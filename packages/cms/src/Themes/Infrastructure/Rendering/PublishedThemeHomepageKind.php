<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Infrastructure\Rendering;

use Cms89\Cms\Content\Contracts\PageMissing;
use Cms89\Cms\Content\Contracts\PublishedPages;
use Cms89\Cms\Site\Contracts\SiteNavigation;
use Cms89\Cms\Themes\Application\ThemeHomepageKind;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(ThemeHomepageKind::class)]
final readonly class PublishedThemeHomepageKind implements ThemeHomepageKind
{
    public function __construct(private SiteNavigation $site, private PublishedPages $pages)
    {
    }

    public function kind(): ?string
    {
        $id = $this->site->homepageId();
        if (null === $id) {
            return null;
        }
        try {
            return 'blog.index' === $this->pages->byId($id)->routeKey ? 'archive' : 'page';
        } catch (PageMissing) {
            return null;
        }
    }
}
