<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Navigation;

use Cms89\Cms\Blog\Domain\PostRepository;
use Cms89\Cms\Content\Contracts\HomepageFallback;
use Cms89\Cms\Content\Contracts\PageMissing;
use Cms89\Cms\Content\Contracts\PublishedPage;
use Cms89\Cms\Content\Contracts\PublishedPages;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

/** Until a homepage is chosen, visitors see the published Blog page once it has posts. */
#[AutoconfigureTag('app.homepage_fallback')]
final readonly class LatestPostsHomepage implements HomepageFallback
{
    public function __construct(private PostRepository $posts, private PublishedPages $pages)
    {
    }

    public function page(): ?PublishedPage
    {
        if (0 === $this->posts->publishedCount()) {
            return null;
        }
        try {
            return $this->pages->byRouteKey('blog.index');
        } catch (PageMissing) {
            return null;
        }
    }
}
