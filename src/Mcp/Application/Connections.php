<?php

declare(strict_types=1);

namespace App\Mcp\Application;

use App\Identity\Contracts\IntegrationAccounts;
use App\Mcp\Domain\Connection;
use App\Mcp\Domain\McpStore;
use App\Shared\Error\UserFacingError;
use Symfony\Component\Clock\ClockInterface;

final readonly class Connections
{
    public const SCOPES = ['read', 'draft', 'preview'];

    public function __construct(
        private McpStore $store,
        private IntegrationAccounts $accounts,
        private ClockInterface $clock,
    ) {
    }

    public function create(
        string $ownerId,
        string $name,
        array $scopes,
        int $days = 30,
        string $siteUrl = 'http://localhost:8000',
    ): array {
        $account = $this->accounts->editor($ownerId) ?? throw new UserFacingError('Only active, verified editors can create AI connections.');
        $name = trim($name);
        if ('' === $name || mb_strlen($name) > 100 || preg_match('/[\x00-\x1f\x7f]/u', $name)) {
            throw new UserFacingError('Give the connection a name of up to 100 characters.');
        }
        $scopes = array_values(array_unique($scopes));
        if (!$scopes || array_diff($scopes, self::SCOPES) || !in_array('read', $scopes, true)) {
            throw new UserFacingError('Connections require read access and supported permissions.');
        }
        if ($days < 1 || $days > 90) {
            throw new UserFacingError('Connections can last from one to ninety days.');
        }
        if (count(array_filter($this->store->owned($ownerId), fn (Connection $c): bool => null === $c->revokedAt && $c->expiresAt > $this->clock->now() && $c->ownerVersion === $account['version'])) >= 100) {
            throw new UserFacingError('You have reached the connection limit.');
        }
        $url = parse_url($siteUrl);
        if (false === $url || !in_array($url['scheme'] ?? '', ['http', 'https'], true) || empty($url['host']) || (isset($url['user']) || isset($url['pass'])) || isset($url['query']) || isset($url['fragment']) || strlen($siteUrl) > 512) {
            throw new UserFacingError('Use the HTTP or HTTPS origin of this CMS.');
        }
        $token = 'cms89_mcp_'.bin2hex(random_bytes(32));
        $connection = new Connection($ownerId, $account['version'], $name, hash('sha256', $token), $scopes, $this->clock->now(), $this->clock->now()->modify('+'.$days.' days'), rtrim($siteUrl, '/'));
        $this->store->save($connection);

        return ['connection' => $connection, 'token' => $token];
    }

    public function authenticate(#[\SensitiveParameter] string $token): Connection
    {
        $this->store->reset();
        if (!preg_match('/^cms89_mcp_[a-f0-9]{64}$/D', $token)) {
            throw new UserFacingError('This AI connection is invalid, expired or revoked.');
        }
        $connection = $this->store->byTokenHash(hash('sha256', $token));

        return $this->valid($connection);
    }

    public function valid(?Connection $connection): Connection
    {
        $account = null === $connection ? null : $this->accounts->editor($connection->ownerId);
        if (null === $connection || null !== $connection->revokedAt || $connection->expiresAt <= $this->clock->now() || null === $account || $account['version'] !== $connection->ownerVersion) {
            throw new UserFacingError('This AI connection is invalid, expired or revoked.');
        }

        return $connection;
    }

    public function owned(string $ownerId): array
    {
        return $this->store->owned($ownerId);
    }

    public function recent(string $ownerId): array
    {
        return $this->store->recent($ownerId);
    }

    public function revoke(string $ownerId, string $id): void
    {
        $connection = $this->store->byId($id);
        if (null === $connection || $connection->ownerId !== $ownerId) {
            throw new UserFacingError('This connection is unavailable.');
        }
        $connection->revokedAt = $this->clock->now();
        $this->store->save($connection);
    }
}
