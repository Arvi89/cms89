<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Domain;

final readonly class ThemeAreaMediaReference
{
    public function __construct(
        public string $themeId,
        public string $assetId,
        public bool $draft,
        public bool $published,
    ) {
    }
}
