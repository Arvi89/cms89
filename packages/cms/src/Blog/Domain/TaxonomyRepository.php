<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Domain;

interface TaxonomyRepository
{
    public function find(string $id): ?TaxonomyTerm;

    public function bySlug(string $type, string $slug): ?TaxonomyTerm;

    /** @return list<TaxonomyTerm> */
    public function all(): array;

    /** @phpstan-impure */
    public function tagByName(string $name): ?TaxonomyTerm;

    /** @return list<TaxonomyTerm> */
    public function matchingTags(string $search, int $limit): array;

    /** Return false if another term already uses this type/slug. */
    public function insert(TaxonomyTerm $term): bool;

    public function save(TaxonomyTerm $term): void;

    public function remove(TaxonomyTerm $term): void;

    public function isUsed(string $id): bool;
}
