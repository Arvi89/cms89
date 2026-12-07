<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Domain;

interface PageRepository
{
    public function find(string $id): ?Page;

    public function findByRouteKey(string $key): ?Page;

    public function findBySlug(string $slug): ?Page;

    public function findPublishedBySlug(string $slug): ?Page;

    /** @return list<Page> */
    public function all(): array;

    /** @return list<Page> */
    public function published(): array;

    public function save(Page $page): void;

    public function remove(Page $page): void;
}
