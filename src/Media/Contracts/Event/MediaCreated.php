<?php

declare(strict_types=1);

namespace App\Media\Contracts\Event;

final readonly class MediaCreated
{
    public function __construct(
        public string $mediaId,
        public string $mimeType,
        public \DateTimeImmutable $occurredAt = new \DateTimeImmutable(),
    ) {
    }
}
