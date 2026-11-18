<?php

declare(strict_types=1);

namespace App\Content\Contracts;

interface PagePresentationProvider
{
    public function key(): string;

    public function present(PublishedPage $page, bool $isHomepage, int $pageNumber): PagePresentation;
}
