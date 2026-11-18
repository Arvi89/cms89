<?php

declare(strict_types=1);

namespace App\Media\Contracts\Event;

final readonly class MediaMoved
{
    public function __construct(
        public string $mediaId,
        public ?string $previousFolderId,
        public ?string $folderId,
        public \DateTimeImmutable $occurredAt = new \DateTimeImmutable(),
    ) {
    }
}
