<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Persistence;

use Cms89\Cms\Blog\Contracts\TaxonomyCatalog;
use Cms89\Cms\Blog\Contracts\TaxonomyTerm;
use Cms89\Cms\Blog\Domain\TaxonomyRepository;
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

    private function view(\Cms89\Cms\Blog\Domain\TaxonomyTerm $term): TaxonomyTerm
    {
        return new TaxonomyTerm($term->getId(), $term->getType(), $term->getName(), $term->getSlug(), $term->getVersion());
    }
}
