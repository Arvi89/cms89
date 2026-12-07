<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

interface PagePresentationProvider
{
    public function key(): string;

    public function present(PublishedPage $page, bool $isHomepage, int $pageNumber): PagePresentation;
}
