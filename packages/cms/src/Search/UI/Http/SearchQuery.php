<?php

declare(strict_types=1);

namespace Cms89\Cms\Search\UI\Http;

use Cms89\Cms\Search\Contracts\SearchPage;
use Symfony\Component\Validator\Constraints as Assert;

final readonly class SearchQuery
{
    public function __construct(
        #[Assert\Length(max: 100)]
        #[Assert\Regex(pattern: '/^[^\p{Cc}]*$/u', message: 'Use a search query without control characters.')]
        public string $q = '',
        #[Assert\Regex('/^(?:all|[a-z][a-z0-9-]{0,39})$/D')]
        public string $type = 'all',
        #[Assert\Range(min: 1, max: SearchPage::MAX_PAGES)]
        public int $page = 1,
    ) {
    }
}
