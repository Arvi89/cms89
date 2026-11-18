<?php

declare(strict_types=1);

namespace App\Blog\Application;

final readonly class PublishedPosts
{
    /** @param list<PublishedPost> $items */
    public function __construct(public array $items, public int $total, public int $page, public int $perPage)
    {
    }
}
