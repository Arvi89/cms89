<?php

declare(strict_types=1);

namespace App\Mcp\Domain;

/** Small write receipts provide both attribution and safe retries. No document bodies or secrets. */
final class Action
{
    public string $id;
    public string $connectionId;
    public string $actorId;
    public string $requestId;
    public string $inputHash;
    public string $tool;
    public array $result;
    public \DateTimeImmutable $createdAt;

    public function __construct(
        Connection $connection,
        string $requestId,
        string $inputHash,
        string $tool,
        array $result,
        \DateTimeImmutable $createdAt,
    ) {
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
