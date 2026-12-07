<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Application;

final readonly class CommentPage
{
    /** @param list<CommentView> $items */
    public function __construct(
        public array $items,
        public int $total,
        public int $page,
        public int $perPage,
    ) {
    }
}
