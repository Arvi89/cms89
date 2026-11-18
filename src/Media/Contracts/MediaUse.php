<?php

declare(strict_types=1);

namespace App\Media\Contracts;

final readonly class MediaUse
{
    public function __construct(
        public string $assetId,
        public string $type,
        public string $id,
        public string $title,
        public bool $draft,
        public bool $published,
    ) {
    }
}
