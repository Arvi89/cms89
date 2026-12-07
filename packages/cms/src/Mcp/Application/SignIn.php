<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Application;

use Cms89\Cms\Identity\Contracts\IntegrationAccounts;
use Cms89\Cms\Mcp\Domain\AuthorizationCode;
use Cms89\Cms\Mcp\Domain\Client;
use Cms89\Cms\Mcp\Domain\McpStore;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\Clock\ClockInterface;

/**
 * Lets AI apps connect by having the editor sign in, as OAuth 2.1 with PKCE:
 * the app registers itself, the editor allows it on this site, and the app trades
 * the one-time code for tokens that open an ordinary connection.
 */
final readonly class SignIn
{
    /** How long the app has to collect the code after the editor allows it. */
    public const int CODE_SECONDS = 300;

    public function __construct(
        private McpStore $store,
        private Connections $connections,
        private IntegrationAccounts $accounts,
        private ClockInterface $clock,
    ) {
    }

    /** @param list<mixed> $redirectUris */
    public function register(?string $name, array $redirectUris): Client
    {
        $redirectUris = array_values(array_unique($redirectUris, SORT_REGULAR));
        if ([] === $redirectUris || count($redirectUris) > 10) {
            throw new SignInError('invalid_redirect_uri', 'Register between one and ten redirect URIs.');
        }
        foreach ($redirectUris as $uri) {
            if (!is_string($uri) || !Client::acceptsRedirect($uri)) {
                throw new SignInError('invalid_redirect_uri', 'Redirect URIs must use HTTPS, a loopback address over HTTP, or an app\'s own URL scheme.');
            }
        }
        $name = trim(preg_replace('/[\x00-\x1f\x7f]+/u', ' ', $name ?? '') ?? '');
        $name = '' === $name ? 'AI app' : mb_substr($name, 0, 60);

        $now = $this->clock->now();
        // Registration is open to anyone, so apps nobody signed in through do not stay.
        $this->store->forgetUnusedClients($now->modify('-1 day'));
        $client = new Client($name, $redirectUris, $now);
        $this->store->saveClient($client);

        return $client;
    }

    public function client(?string $id): ?Client
    {
        return null === $id || 1 !== preg_match('/^[a-f0-9]{32}$/D', $id) ? null : $this->store->client($id);
    }

    /**
     * The editor allowed the app: issue the one-time code it collects at the token endpoint.
     *
     * @param list<string> $scopes
     */
    public function approve(Client $client, string $ownerId, string $redirectUri, string $challenge, array $scopes, int $days, string $siteUrl): string
    {
        if (null === $this->accounts->editor($ownerId)) {
            throw new UserFacingError('Only active, verified editors can connect AI apps.');
        }
        if (!$client->redirectsTo($redirectUri) || 1 !== preg_match('/^[A-Za-z0-9_-]{43}$/D', $challenge)) {
            throw new UserFacingError('This sign-in request is invalid. Start again from your AI app.');
        }
        $now = $this->clock->now();
        $code = bin2hex(random_bytes(32));
        $this->store->forgetCodes($now->modify('-1 day'));
        $this->store->saveCode(new AuthorizationCode(hash('sha256', $code), $client->id, $ownerId, $redirectUri, $challenge, $scopes, $days, $siteUrl, $now, $now->modify('+'.self::CODE_SECONDS.' seconds')));
        $client->authorize($now);
        $this->store->saveClient($client);

        return $code;
    }

    /** @return array{access_token: string, token_type: string, expires_in: int, refresh_token: string, scope: string} */
    public function exchange(string $clientId, #[\SensitiveParameter] string $code, string $redirectUri, #[\SensitiveParameter] string $verifier): array
    {
        $result = $this->store->transaction(function () use ($clientId, $code, $redirectUri, $verifier): array {
            $now = $this->clock->now();
            $saved = 1 === preg_match('/^[a-f0-9]{64}$/D', $code) ? $this->store->code(hash('sha256', $code)) : null;
            if (null === $saved) {
                return ['error' => 'This sign-in code is invalid. Connect the app again.'];
            }
            if (null !== $saved->usedAt) {
                // A code used twice may have been intercepted: end what the first use opened (RFC 6749, section 4.1.2).
                if (null !== $saved->connectionId) {
                    try {
                        $this->connections->revoke($saved->ownerId, $saved->connectionId);
                    } catch (UserFacingError) {
                    }
                }

                return ['error' => 'This sign-in code was already used. Connect the app again.'];
            }
            // client_id is required, but PKCE already proves the caller started this sign-in.
            $clientId = '' === $clientId ? $saved->clientId : $clientId;
            if (!$saved->isUsable($now) || $saved->clientId !== $clientId || $saved->redirectUri !== $redirectUri || !$saved->verifies($verifier)) {
                $saved->spend($now);
                $this->store->saveCode($saved);

                return ['error' => 'This sign-in code is invalid or expired. Connect the app again.'];
            }
            $client = $this->store->client($clientId);
            try {
                $opened = $this->connections->open($saved->ownerId, $clientId, $client->name ?? 'AI app', $saved->scopes, $saved->days, $saved->siteUrl);
            } catch (UserFacingError $error) {
                $saved->spend($now);
                $this->store->saveCode($saved);

                return ['error' => $error->getMessage()];
            }
            $saved->spend($now, $opened['connection']->id);
            $this->store->saveCode($saved);

            return $opened;
        });
        if (isset($result['error'])) {
            throw new SignInError('invalid_grant', $result['error']);
        }

        return $this->tokens($result);
    }

    /** @return array{access_token: string, token_type: string, expires_in: int, refresh_token: string, scope: string} */
    public function refresh(string $clientId, #[\SensitiveParameter] string $refreshToken): array
    {
        try {
            return $this->tokens($this->connections->refresh($clientId, $refreshToken));
        } catch (UserFacingError $error) {
            throw new SignInError('invalid_grant', $error->getMessage());
        }
    }

    /**
     * @param array{connection: \Cms89\Cms\Mcp\Domain\Connection, token: string, refreshToken: string} $opened
     *
     * @return array{access_token: string, token_type: string, expires_in: int, refresh_token: string, scope: string}
     */
    private function tokens(array $opened): array
    {
        $expires = $opened['connection']->tokenExpiresAt ?? $this->clock->now()->modify('+'.Connections::TOKEN_SECONDS.' seconds');

        return [
            'access_token' => $opened['token'],
            'token_type' => 'Bearer',
            'expires_in' => max(1, $expires->getTimestamp() - $this->clock->now()->getTimestamp()),
            'refresh_token' => $opened['refreshToken'],
            'scope' => implode(' ', $opened['connection']->scopes),
        ];
    }
}
