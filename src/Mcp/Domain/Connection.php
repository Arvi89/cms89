<?php

declare(strict_types=1);

namespace App\Mcp\Domain;

use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity,ORM\Table(name: 'mcp_connections')]
#[ORM\Index(name: 'mcp_connection_owner', columns: ['owner_id', 'created_at'])]
final class Connection
{
    #[ORM\Id,ORM\Column(length: 32)] public string $id;
    #[ORM\Column(length: 32)] public string $ownerId;
    #[ORM\Column(type: 'integer')] public int $ownerVersion;
    #[ORM\Column(length: 100)] public string $name;
    #[ORM\Column(length: 64, unique: true)] public string $tokenHash;
    #[ORM\Column(length: 512)] public string $siteUrl;
    #[ORM\Column(type: 'json')] public array $scopes;
    #[ORM\Column(type: 'datetime_immutable')] public \DateTimeImmutable $createdAt;
    #[ORM\Column(type: 'datetime_immutable')] public \DateTimeImmutable $expiresAt;
    #[ORM\Column(type: 'datetime_immutable', nullable: true)] public ?\DateTimeImmutable $lastUsedAt = null;
    #[ORM\Column(type: 'datetime_immutable', nullable: true)] public ?\DateTimeImmutable $revokedAt = null;
    public function __construct(string $ownerId, int $ownerVersion, string $name, string $tokenHash, array $scopes, \DateTimeImmutable $createdAt, \DateTimeImmutable $expiresAt, string $siteUrl)
    {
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
