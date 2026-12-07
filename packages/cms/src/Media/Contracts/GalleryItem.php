<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts;

final readonly class GalleryItem
{
    /**
     * @param list<array{src: string, alt: string, caption: string}> $images
     * @param list<MediaUse>                                         $usages
     */
    public function __construct(
        public string $id,
        public string $name,
        public int $version,
        public array $images,
        public string $layout,
        public int $columns,
        public bool $lightbox,
        public bool $archived,
        public \DateTimeImmutable $createdAt,
        public \DateTimeImmutable $updatedAt,
        public array $usages = [],
    ) {
    }
}
