<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Contracts;

final readonly class DiscoveredPost
{
    public function __construct(
        public string $id,
        public string $title,
        public string $slug,
        public string $excerpt,
        public string $publishedAt,
        public bool $showDate,
    ) {
    }
}
