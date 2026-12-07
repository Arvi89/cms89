<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Domain;

interface SeriesRepository
{
    public function find(string $id): ?Series;

    public function bySlug(string $slug): ?Series;

    public function all(): array;

    /** @return list<Post> */
    public function members(string $id, bool $publishedOnly): array;

    public function save(Series $series): void;

    public function remove(Series $series): void;
}
