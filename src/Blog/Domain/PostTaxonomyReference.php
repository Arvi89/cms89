<?php

declare(strict_types=1);

namespace App\Blog\Domain;

final readonly class PostTaxonomyReference
{
    public function __construct(
        public string $postId,
        public string $termId,
        public bool $draft,
        public bool $published,
    ) {
    }
}
