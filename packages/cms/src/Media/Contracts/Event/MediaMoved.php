<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts\Event;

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
