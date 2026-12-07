<?php

declare(strict_types=1);

namespace Cms89\Cms\Patterns\Contracts;

final readonly class PatternPage
{
    /** @param list<PatternView> $items */
    public function __construct(public array $items, public int $total, public int $offset, public int $limit)
    {
    }
}
