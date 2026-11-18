<?php

declare(strict_types=1);

namespace App\Blog\Application\Comments;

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
