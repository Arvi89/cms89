<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Contracts;

final readonly class TaxonomyTerm
{
    public function __construct(
        public string $id,
        public string $type,
        public string $name,
        public string $slug,
        public int $version = 1,
    ) {
    }
}
