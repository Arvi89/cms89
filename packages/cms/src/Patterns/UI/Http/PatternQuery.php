<?php

declare(strict_types=1);

namespace Cms89\Cms\Patterns\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class PatternQuery
{
    public function __construct(
        #[Assert\Length(max: 100)] public string $search = '',
        #[Assert\Range(min: 0, max: 100000)] public int $offset = 0,
        #[Assert\Range(min: 1, max: 50)] public int $limit = 24,
    ) {
    }
}
