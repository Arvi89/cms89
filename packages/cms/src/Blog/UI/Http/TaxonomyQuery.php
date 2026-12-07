<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class TaxonomyQuery
{
    public function __construct(#[Assert\Choice(choices: ['category', 'tag'])] public string $type = 'category')
    {
    }
}
