<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Presentation;

use Cms89\Cms\Content\Contracts\PagePresentation;
use Cms89\Cms\Content\Contracts\PagePresentationProvider;
use Cms89\Cms\Content\Contracts\PublishedPage;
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
