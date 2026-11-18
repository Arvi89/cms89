<?php

declare(strict_types=1);

namespace App\History\Contracts;

final readonly class RevisionView
{
    public function __construct(
        public string $id,
        public int $version,
        public array $snapshot,
        public string $status,
        public ?string $actorId,
        public \DateTimeImmutable $createdAt,
    ) {
    }
}
