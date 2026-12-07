<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class BlogQuery
{
    public function __construct(#[Assert\Range(min: 1, max: 100000)] public int $page = 1)
    {
    }
}
