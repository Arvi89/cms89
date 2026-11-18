<?php

declare(strict_types=1);

namespace App\Mcp\Domain;

use Doctrine\ORM\Mapping as ORM;

/** Small write receipts provide both attribution and safe retries. No document bodies or secrets. */
#[ORM\Entity,ORM\Table(name: 'mcp_actions')]
#[ORM\UniqueConstraint(name: 'mcp_action_request', columns: ['connection_id', 'request_id'])]
#[ORM\Index(name: 'mcp_action_connection', columns: ['connection_id', 'created_at'])]
final class Action
{
    #[ORM\Id,ORM\Column(length: 32)] public string $id;
    #[ORM\Column(length: 32)] public string $connectionId;
    #[ORM\Column(length: 32)] public string $actorId;
    #[ORM\Column(length: 80)] public string $requestId;
    #[ORM\Column(length: 64)] public string $inputHash;
    #[ORM\Column(length: 50)] public string $tool;
    #[ORM\Column(type: 'json')] public array $result;
    #[ORM\Column(type: 'datetime_immutable')] public \DateTimeImmutable $createdAt;
    public function __construct(Connection $connection, string $requestId, string $inputHash, string $tool, array $result, \DateTimeImmutable $createdAt)
    {
        $this->id = bin2hex(random_bytes(16));
        $this->connectionId = $connection->id;
        $this->actorId = $connection->ownerId;
        $this->requestId = $requestId;
        $this->inputHash = $inputHash;
        $this->tool = $tool;
        $this->result = $result;
        $this->createdAt = $createdAt;
    }
}
