<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class PostSearchQuery
{
    public function __construct(
        #[Assert\Length(max: 100)]
        #[Assert\Regex(pattern: '/^[^\p{Cc}]*$/u', message: 'Use a search query without control characters.')]
        public string $q = '',
        #[Assert\Range(min: 1, max: 100000)]
        public int $page = 1,
    ) {
    }
}
