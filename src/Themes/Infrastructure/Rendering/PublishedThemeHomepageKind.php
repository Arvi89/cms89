<?php

declare(strict_types=1);

namespace App\Themes\Infrastructure\Rendering;

use App\Content\Contracts\PageMissing;
use App\Content\Contracts\PublishedPages;
use App\Site\Contracts\SiteNavigation;
use App\Themes\Application\ThemeHomepageKind;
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
