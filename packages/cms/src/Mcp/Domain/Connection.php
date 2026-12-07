<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Domain;

final class Connection
{
    public private(set) string $id;
    public private(set) ?\DateTimeImmutable $lastUsedAt = null;
    public private(set) ?\DateTimeImmutable $revokedAt = null;
    public private(set) ?string $refreshHash = null;
    public private(set) ?\DateTimeImmutable $tokenExpiresAt = null;

    /**
     * A connection has either a token the editor copied into their client (no client id),
     * or one an app received when the editor signed in through it (with the app's client id).
     *
     * @param list<string> $scopes
     */
    public function __construct(
        public private(set) string $ownerId,
        public private(set) int $ownerVersion,
        public private(set) string $name,
        public private(set) string $tokenHash,
        public private(set) array $scopes,
        public private(set) \DateTimeImmutable $createdAt,
        public private(set) \DateTimeImmutable $expiresAt,
        public private(set) string $siteUrl,
        public private(set) ?string $clientId = null,
    ) {
        $this->id = bin2hex(random_bytes(16));
    }

    /** Usable until it expires or is revoked, and only while the owner's account is unchanged. */
    public function isActiveFor(int $ownerVersion, \DateTimeImmutable $now): bool
    {
        return null === $this->revokedAt && $this->expiresAt > $now && $this->ownerVersion === $ownerVersion;
    }

    /** A signed-in app's access token lasts an hour; a copied token lasts as long as the connection. */
    public function acceptsToken(\DateTimeImmutable $now): bool
    {
        return null === $this->tokenExpiresAt || $this->tokenExpiresAt > $now;
    }

    /**
     * Signed-in apps get a new access token and a new single-use refresh token together.
     * Each renewal also moves the end of the connection, so an app in use stays connected.
     */
    public function renew(string $tokenHash, string $refreshHash, \DateTimeImmutable $tokenExpiresAt, \DateTimeImmutable $expiresAt): void
    {
        $this->tokenHash = $tokenHash;
        $this->refreshHash = $refreshHash;
        $this->expiresAt = max($this->expiresAt, $expiresAt);
        $this->tokenExpiresAt = min($tokenExpiresAt, $this->expiresAt);
    }

    public function allows(string $scope): bool
    {
        return in_array($scope, $this->scopes, true);
    }

    public function revoke(\DateTimeImmutable $at): void
    {
        $this->revokedAt ??= $at;
    }

    public function markUsed(\DateTimeImmutable $at): void
    {
        $this->lastUsedAt = $at;
    }
}
