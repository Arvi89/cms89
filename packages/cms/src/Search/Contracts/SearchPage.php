<?php

declare(strict_types=1);

namespace Cms89\Cms\Search\Contracts;

final readonly class SearchPage
{
    public const PER_PAGE = 10;
    public const MAX_PAGES = 1000;

    /** @param list<SearchItem> $items */
    public function __construct(
        public array $items,
        public int $total,
        public string $query,
        public string $type,
        public int $page,
        public int $perPage = self::PER_PAGE,
    ) {
    }
}
