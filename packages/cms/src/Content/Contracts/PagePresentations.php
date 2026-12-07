<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

interface PagePresentations
{
    public function present(PublishedPage $page, bool $isHomepage, int $pageNumber = 1): PagePresentation;
}
