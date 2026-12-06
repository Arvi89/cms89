<?php

declare(strict_types=1);

namespace App\Publishing\Domain;

final class ScheduledPublication
{
    public string $id;
    public int $version = 1;
    public string $status = 'scheduled';
    public ?string $error = null;

    public function __construct(
        public string $contentType,
        public string $contentId,
        public string $title,
        public int $sourceVersion,
        public array $snapshot,
        public \DateTimeImmutable $scheduledAt,
    ) {
        $this->id = bin2hex(random_bytes(16));
    }

    public function revision(): string
    {
        return $this->id.':'.$this->version;
    }
}
