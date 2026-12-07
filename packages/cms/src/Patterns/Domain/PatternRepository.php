<?php

declare(strict_types=1);

namespace Cms89\Cms\Patterns\Domain;

interface PatternRepository
{
    public function find(string $id): ?Pattern;

    /** @return list<Pattern> */
    public function search(string $search, int $offset, int $limit): array;

    public function count(string $search): int;

    public function save(Pattern $pattern): void;

    public function remove(Pattern $pattern): void;
}
