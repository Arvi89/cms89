<?php

declare(strict_types=1);

namespace App\Content\Application;

use App\Content\Contracts\PublishedPage;
use App\Content\Domain\Page;
use App\Content\Domain\PageRepository;
use App\Content\Domain\PageStatus;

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

    /** @return list<Page> */
    public function all(): array
    {
        return $this->pages->all();
    }

    /** @return list<PublishedPage> */
    public function published(): array
    {
        return array_map($this->snapshot(...), $this->pages->published());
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
