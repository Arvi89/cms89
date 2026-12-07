<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Domain;

/**
 * What a person allowed on the sign-in page, waiting for the app to collect it once.
 * Only the code's hash is stored; the app proves it started the sign-in with PKCE.
 */
final class AuthorizationCode
{
    public private(set) ?\DateTimeImmutable $usedAt = null;
    public private(set) ?string $connectionId = null;

    /** @param list<string> $scopes */
    public function __construct(
        public private(set) string $hash,
        public private(set) string $clientId,
        public private(set) string $ownerId,
        public private(set) string $redirectUri,
        public private(set) string $challenge,
        public private(set) array $scopes,
        public private(set) int $days,
        public private(set) string $siteUrl,
        public private(set) \DateTimeImmutable $createdAt,
        public private(set) \DateTimeImmutable $expiresAt,
    ) {
    }

    /** PKCE with S256 (RFC 7636): the verifier hashes to the challenge sent when the sign-in started. */
    public function verifies(string $verifier): bool
    {
        if (1 !== preg_match('/^[A-Za-z0-9._~-]{43,128}$/D', $verifier)) {
            return false;
        }

        return hash_equals($this->challenge, rtrim(strtr(base64_encode(hash('sha256', $verifier, true)), '+/', '-_'), '='));
    }

    public function isUsable(\DateTimeImmutable $now): bool
    {
        return null === $this->usedAt && $this->expiresAt > $now;
    }

    /** A code works once. Spending it without a connection (a failed exchange) also ends it. */
    public function spend(\DateTimeImmutable $at, ?string $connectionId = null): void
    {
        $this->usedAt ??= $at;
        $this->connectionId ??= $connectionId;
    }
}
