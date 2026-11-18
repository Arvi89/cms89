<?php

declare(strict_types=1);

namespace App\Blog\Infrastructure\Persistence;

use App\Blog\Contracts\TaxonomyCatalog;
use App\Blog\Contracts\TaxonomyTerm;
use App\Blog\Domain\TaxonomyRepository;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(TaxonomyCatalog::class)]
final readonly class TaxonomyDirectory implements TaxonomyCatalog
{
    public function __construct(private TaxonomyRepository $terms)
    {
    }

    public function list(): array
    {
        return array_map($this->view(...), $this->terms->all());
    }

    public function find(string $id): ?TaxonomyTerm
    {
        $term = $this->terms->find($id);

        return null === $term ? null : $this->view($term);
    }

    public function bySlug(string $type, string $slug): ?TaxonomyTerm
    {
        $term = $this->terms->bySlug($type, $slug);

        return null === $term ? null : $this->view($term);
    }

    private function view(\App\Blog\Domain\TaxonomyTerm $term): TaxonomyTerm
    {
        return new TaxonomyTerm($term->getId(), $term->getType(), $term->getName(), $term->getSlug(), $term->getVersion());
    }
}
