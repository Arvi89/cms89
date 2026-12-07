<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts;

final readonly class MediaItem
{
    /** @param list<MediaUse> $usages */
    public function __construct(
        public string $id,
        public string $name,
        public ?string $folderId,
        public string $mimeType,
        public int $width,
        public int $height,
        public int $bytes,
        public \DateTimeImmutable $createdAt,
        public array $usages = [],
        public string $scope = 'site',
        public string $kind = 'image',
        public ?string $sourceUrl = null,
        public ?string $provider = null,
        public ?string $embedUrl = null,
        public ?string $filename = null,
        public string $title = '',
        public string $alt = '',
        public string $caption = '',
        public int $version = 1,
        public bool $archived = false,
        public ?\DateTimeImmutable $updatedAt = null,
    ) {
    }
}
