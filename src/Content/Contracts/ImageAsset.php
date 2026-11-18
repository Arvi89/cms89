<?php

declare(strict_types=1);

namespace App\Content\Contracts;

final readonly class ImageAsset
{
    public function __construct(
        public string $id,
        public string $path,
        public string $mimeType,
        public int $width,
        public int $height,
    ) {
    }
}
