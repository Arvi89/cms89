<?php

declare(strict_types=1);

namespace App\Blog\Contracts;

/** Reads current post state from storage, so a post unpublished elsewhere is never reported as live. */
interface PostReferences
{
    /**
     * @param list<string> $ids
     *
     * @return array<string, PostReference> keyed by post id; deleted posts are left out
     */
    public function forIds(array $ids): array;

    public function published(string $slug): ?PostReference;
}
