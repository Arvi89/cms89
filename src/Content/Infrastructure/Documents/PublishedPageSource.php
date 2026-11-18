<?php

declare(strict_types=1);

namespace App\Content\Infrastructure\Documents;

use App\Content\Application\PageNotFound;
use App\Content\Application\PageQueries;
use App\Content\Contracts\PageMissing;
use App\Content\Contracts\PublishedPage;
use App\Content\Contracts\PublishedPages;
use App\Content\Domain\PageRepository;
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
