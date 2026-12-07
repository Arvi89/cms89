<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Application;

use Cms89\Cms\Content\Contracts\PublishedPage;
use Cms89\Cms\Content\Domain\Page;
use Cms89\Cms\Content\Domain\PageRepository;
use Cms89\Cms\Content\Domain\PageStatus;

final readonly class PageQueries
{
    public function __construct(private PageRepository $pages)
    {
    }

    public function get(string $id): Page
    {
        return $this->pages->find($id) ?? throw new PageNotFound();
    }

    public function publishedById(string $id): PublishedPage
    {
        $page = $this->pages->find($id);
        if (null === $page || PageStatus::Published !== $page->getStatus()) {
            throw new PageNotFound();
        }

        return $this->snapshot($page);
    }

    public function publishedBySlug(string $slug): PublishedPage
    {
        return $this->snapshot($this->pages->findPublishedBySlug($slug) ?? throw new PageNotFound());
    }

    private function snapshot(Page $page): PublishedPage
    {
        return new PublishedPage(
            $page->getId(), $page->getPublishedTitle(), $page->getPublishedSlug(),
            $page->getPublishedContent(), $page->getPublishedDocument()->toArray(), $page->getPublishedAt(),
            $page->isPublishedShowTitle(), $page->isPublishedShowDate(), $page->getRouteKey(), $page->getPublishedSeo(), $page->getPublishedSidebar(),
        );
    }
}
