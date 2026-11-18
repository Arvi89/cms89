<?php

declare(strict_types=1);

namespace App\Blog\Application;

use App\Blog\Contracts\EditorPost;
use App\Blog\Contracts\PostMissing;
use App\Blog\Domain\PostRepository;

final readonly class PostQueries
{
    public function __construct(private PostRepository $posts)
    {
    }

    /** @return list<EditorPost> */
    public function all(): array
    {
        return array_map(PostViews::editor(...), $this->posts->all());
    }

    public function published(int $page = 1, int $perPage = 10, ?string $categoryId = null, ?string $tagId = null): PublishedPosts
    {
        if ($page < 1 || $perPage < 1 || $perPage > 100 || $page > 1000000) {
            throw new \DomainException('Invalid blog page.');
        }

        return new PublishedPosts(
            array_map(PostViews::published(...), $this->posts->published(($page - 1) * $perPage, $perPage, $categoryId, $tagId)),
            $this->posts->publishedCount($categoryId, $tagId), $page, $perPage,
        );
    }

    public function publishedBySlug(string $slug): PublishedPost
    {
        return PostViews::published($this->posts->findPublishedBySlug($slug) ?? throw new PostMissing());
    }
}
