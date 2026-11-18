<?php

declare(strict_types=1);

namespace App\Media\Contracts;

final readonly class GalleryPage
{
    /** @param list<GalleryItem> $items */
    public function __construct(
        public array $items,
        public int $total,
        public int $offset,
        public int $limit,
    ) {
    }
}
