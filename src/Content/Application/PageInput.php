<?php

declare(strict_types=1);

namespace App\Content\Application;

final class PageInput
{
    public function __construct(
        public string $title = '',
        public string $slug = '',
        public string $content = '',
        public bool $showTitle = true,
        public bool $showDate = true,
    ) {
    }
}
