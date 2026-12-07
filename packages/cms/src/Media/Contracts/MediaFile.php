<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts;

final readonly class MediaFile
{
    public function __construct(
        public string $id,
        public string $path,
        public string $mimeType,
        public int $width,
        public int $height,
        public ?string $filename = null,
        public int $bytes = 0,
    ) {
    }
}
