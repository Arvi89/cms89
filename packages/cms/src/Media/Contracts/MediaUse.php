<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts;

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
