<?php

declare(strict_types=1);

namespace App\Blog\Contracts;

interface TaxonomyCatalog
{
    /** @return list<TaxonomyTerm> */
    public function list(): array;

    public function find(string $id): ?TaxonomyTerm;

    public function bySlug(string $type, string $slug): ?TaxonomyTerm;
}
