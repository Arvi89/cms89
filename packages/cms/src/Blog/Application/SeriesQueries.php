<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Application;

use Cms89\Cms\Blog\Domain\SeriesRepository;

final readonly class SeriesQueries
{
    public function __construct(private SeriesRepository $series, private ManageSeries $manage)
    {
    }

    public function bySlug(string $slug): ?array
    {
        $series = $this->series->bySlug($slug);
        if (null === $series) {
            return null;
        }
        $posts = array_map(PostViews::published(...), $this->manage->members($series->getId(), true));
        if (!$posts) {
            return null;
        }

        return ['series' => $this->manage->find($series->getId()), 'posts' => $posts];
    }

    public function navigation(string $id, ?string $postId): ?array
    {
        $series = $this->manage->find($id);
        if (null === $series) {
            return null;
        }
        $posts = array_map(PostViews::published(...), $this->manage->members($id, true));
        $index = array_search($postId, array_column($posts, 'id'), true);
        $item = static fn (PublishedPost $post) => ['title' => $post->title, 'slug' => $post->slug];

        return [...$series, 'position' => false === $index ? null : $index + 1, 'total' => count($posts), 'previous' => false === $index || 0 === $index ? null : $item($posts[$index - 1]), 'next' => false === $index || $index + 1 >= count($posts) ? null : $item($posts[$index + 1])];
    }
}
