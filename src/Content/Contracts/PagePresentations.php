<?php

declare(strict_types=1);

namespace App\Content\Contracts;

interface PagePresentations
{
    public function present(PublishedPage $page, bool $isHomepage, int $pageNumber = 1): PagePresentation;
}
