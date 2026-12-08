<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

interface PageLibrary
{
    public function list(string $search, string $status, int $page): array;

    /** @return array{id: string, status: string, slug: string}|null */
    public function feature(string $routeKey): ?array;
}
