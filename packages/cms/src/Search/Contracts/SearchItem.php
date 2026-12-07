<?php

declare(strict_types=1);

namespace Cms89\Cms\Search\Contracts;

final readonly class SearchItem
{
    public function __construct(
        public string $id,
        public string $type,
        public string $title,
        public string $url,
        public string $excerpt,
        public string $publishedAt,
        public bool $showDate,
        public int $score = 0,
    ) {
    }
}
