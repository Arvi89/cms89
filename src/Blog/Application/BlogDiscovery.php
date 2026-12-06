<?php

declare(strict_types=1);

namespace App\Blog\Application;

use App\Blog\Contracts\DiscoveredPost;
use App\Blog\Contracts\PostSearchResults;
use App\Blog\Contracts\PublishedCategory;

/** Lightweight public discovery without loading full editor documents. */
interface BlogDiscovery
{
    /** @return list<DiscoveredPost> */
    public function recent(int $limit = 5): array;

    /** @return list<PublishedCategory> */
    public function categories(): array;

    public function search(string $query, int $page = 1, int $perPage = 10): PostSearchResults;
}
