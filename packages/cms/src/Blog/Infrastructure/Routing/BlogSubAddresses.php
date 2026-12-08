<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Routing;

use Cms89\Cms\Content\Contracts\PageLibrary;
use Cms89\Cms\Site\Contracts\PagesWithSubAddresses;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

/** The Blog page: its posts, categories, tags and series live below its address. */
#[AsAlias(PagesWithSubAddresses::class)]
final readonly class BlogSubAddresses implements PagesWithSubAddresses
{
    public function __construct(private PageLibrary $pages)
    {
    }

    public function has(string $pageId): bool
    {
        return $pageId === ($this->pages->feature(BlogAddress::PAGE)['id'] ?? null);
    }
}
