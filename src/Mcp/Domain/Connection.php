<?php

declare(strict_types=1);

namespace App\Mcp\Domain;

final class Connection
{
    public string $id;
    public string $ownerId;
    public int $ownerVersion;
    public string $name;
    public string $tokenHash;
    public string $siteUrl;
    public array $scopes;
    public \DateTimeImmutable $createdAt;
    public \DateTimeImmutable $expiresAt;
    public ?\DateTimeImmutable $lastUsedAt = null;
    public ?\DateTimeImmutable $revokedAt = null;

    public function __construct(
        string $ownerId,
        int $ownerVersion,
        string $name,
        string $tokenHash,
        array $scopes,
        \DateTimeImmutable $createdAt,
        \DateTimeImmutable $expiresAt,
        string $siteUrl,
    ) {
        $this->id = bin2hex(random_bytes(16));
        $this->ownerId = $ownerId;
        $this->ownerVersion = $ownerVersion;
        $this->name = $name;
        $this->tokenHash = $tokenHash;
        $this->scopes = $scopes;
        $this->createdAt = $createdAt;
        $this->expiresAt = $expiresAt;
        $this->siteUrl = $siteUrl;
    }
}
