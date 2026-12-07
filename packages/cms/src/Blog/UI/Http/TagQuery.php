<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class TagQuery
{
    public function __construct(
        #[Assert\Length(max: 100)] public string $search = '',
        #[Assert\Range(min: 1, max: 20)] public int $limit = 10,
    ) {
    }
}
