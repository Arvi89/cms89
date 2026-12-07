<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Domain;

/** Searchable projection of a post's draft and published media references. */
final readonly class PostMediaReference
{
    public function __construct(
        public string $postId,
        public string $assetId,
        public bool $draft,
        public bool $published,
    ) {
    }
}
