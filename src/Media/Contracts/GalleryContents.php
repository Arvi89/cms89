<?php

declare(strict_types=1);

namespace App\Media\Contracts;

/** Shared image content only; no administration metadata or private owner titles. */
final readonly class GalleryContents
{
    /** @param list<array{src: string, alt: string, caption: string}> $images */
    public function __construct(
        public array $images,
        public string $layout,
        public int $columns,
        public bool $lightbox,
    ) {
    }
}
