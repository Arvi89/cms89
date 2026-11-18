<?php

declare(strict_types=1);

namespace App\Blog\UI\Presentation;

use App\Content\Contracts\PagePresentation;
use App\Content\Contracts\PagePresentationProvider;
use App\Content\Contracts\PublishedPage;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.page_presentation_provider')]
final readonly class BlogPagePresentationProvider implements PagePresentationProvider
{
    public function key(): string
    {
        return 'blog.index';
    }

    public function present(PublishedPage $page, bool $isHomepage, int $pageNumber): PagePresentation
    {
        return new PagePresentation('@blog/public/index.html.twig', [
            'page' => $page,
            'page_number' => $pageNumber,
            'is_homepage' => $isHomepage,
        ]);
    }
}
