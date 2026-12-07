<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\Documents;

use Cms89\Cms\Content\Application\PageNotFound;
use Cms89\Cms\Content\Application\PageQueries;
use Cms89\Cms\Content\Contracts\PageMissing;
use Cms89\Cms\Content\Contracts\PublishedPage;
use Cms89\Cms\Content\Contracts\PublishedPages;
use Cms89\Cms\Content\Domain\PageRepository;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(PublishedPages::class)]
final readonly class PublishedPageSource implements PublishedPages
{
    public function __construct(private PageQueries $queries, private PageRepository $pages)
    {
    }

    public function byId(string $id): PublishedPage
    {
        try {
            return $this->queries->publishedById($id);
        } catch (PageNotFound) {
            throw new PageMissing();
        }
    }

    public function bySlug(string $slug): PublishedPage
    {
        try {
            return $this->queries->publishedBySlug($slug);
        } catch (PageNotFound) {
            throw new PageMissing();
        }
    }

    public function byRouteKey(string $key): PublishedPage
    {
        $page = $this->pages->findByRouteKey($key) ?? throw new PageMissing();

        return $this->byId($page->getId());
    }
}
