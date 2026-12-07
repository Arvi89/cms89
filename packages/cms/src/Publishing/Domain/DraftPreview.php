<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\Domain;

final readonly class DraftPreview
{
    public string $id;

    public function __construct(
        public string $contentType,
        public string $contentId,
        public string $title,
        public int $sourceVersion,
        public array $snapshot,
        public \DateTimeImmutable $expiresAt,
    ) {
        $this->id = bin2hex(random_bytes(16));
    }

    public function isActive(\DateTimeImmutable $now): bool
    {
        return $this->expiresAt > $now;
    }
}
