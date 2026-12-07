<?php

declare(strict_types=1);

namespace Cms89\Cms\Search\Contracts;

final readonly class SearchBatch
{
    /** @param list<SearchItem> $items */
    public function __construct(public array $items, public int $total)
    {
    }
}
