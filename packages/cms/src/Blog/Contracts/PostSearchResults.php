<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Contracts;

final readonly class PostSearchResults
{
    /** @param list<DiscoveredPost> $items */
    public function __construct(
        public array $items,
        public int $total,
        public int $page,
        public int $perPage,
        public string $query,
    ) {
    }
}
