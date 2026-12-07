<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts;

final readonly class MediaPage
{
    /** @param list<MediaItem> $items */
    public function __construct(
        public array $items,
        public int $total,
        public int $offset,
        public int $limit,
    ) {
    }
}
