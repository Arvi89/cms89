<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Domain;

/** Small write receipts provide both attribution and safe retries. No document bodies or secrets. */
final readonly class Action
{
    public string $id;
    public string $connectionId;
    public string $actorId;

    /** @param array<string, mixed> $result */
    public function __construct(
        Connection $connection,
        public string $requestId,
        public string $inputHash,
        public string $tool,
        public array $result,
        public \DateTimeImmutable $createdAt,
    ) {
        $this->id = bin2hex(random_bytes(16));
        $this->connectionId = $connection->id;
        $this->actorId = $connection->ownerId;
    }
}
