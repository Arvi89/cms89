<?php

declare(strict_types=1);

namespace App\Content\Infrastructure\Documents;

use App\Content\Contracts\PagePresentation;
use App\Content\Contracts\PagePresentationProvider;
use App\Content\Contracts\PagePresentations;
use App\Content\Contracts\PublishedPage;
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
