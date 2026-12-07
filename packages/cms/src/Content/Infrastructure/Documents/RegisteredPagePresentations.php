<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\Documents;

use Cms89\Cms\Content\Contracts\PagePresentation;
use Cms89\Cms\Content\Contracts\PagePresentationProvider;
use Cms89\Cms\Content\Contracts\PagePresentations;
use Cms89\Cms\Content\Contracts\PublishedPage;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

#[AsAlias(PagePresentations::class)]
final readonly class RegisteredPagePresentations implements PagePresentations
{
    /** @param iterable<PagePresentationProvider> $providers */
    public function __construct(#[AutowireIterator('app.page_presentation_provider')] private iterable $providers)
    {
    }

    public function present(PublishedPage $page, bool $isHomepage, int $pageNumber = 1): PagePresentation
    {
        foreach ($this->providers as $provider) {
            if ($page->routeKey === $provider->key()) {
                return $provider->present($page, $isHomepage, $pageNumber);
            }
        }

        return new PagePresentation('@content/public/page.html.twig', ['page' => $page, 'is_homepage' => $isHomepage]);
    }
}
