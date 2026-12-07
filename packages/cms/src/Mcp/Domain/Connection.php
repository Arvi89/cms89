<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Domain;

final class Connection
{
    public private(set) string $id;
    public private(set) ?\DateTimeImmutable $lastUsedAt = null;
    public private(set) ?\DateTimeImmutable $revokedAt = null;

    /** @param list<string> $scopes */
    public function __construct(
        public private(set) string $ownerId,
        public private(set) int $ownerVersion,
        public private(set) string $name,
        public private(set) string $tokenHash,
        public private(set) array $scopes,
        public private(set) \DateTimeImmutable $createdAt,
        public private(set) \DateTimeImmutable $expiresAt,
        public private(set) string $siteUrl,
    ) {
        $this->id = bin2hex(random_bytes(16));
    }

    /** Usable until it expires or is revoked, and only while the owner's account is unchanged. */
    public function isActiveFor(int $ownerVersion, \DateTimeImmutable $now): bool
    {
        return null === $this->revokedAt && $this->expiresAt > $now && $this->ownerVersion === $ownerVersion;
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
