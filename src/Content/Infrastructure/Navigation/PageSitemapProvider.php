<?php

declare(strict_types=1);

namespace App\Content\Infrastructure\Navigation;

use App\Content\Domain\PageRepository;
use App\Site\Contracts\SitemapEntry;
use App\Site\Contracts\SitemapProvider;
use App\Site\Contracts\SiteNavigation;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.sitemap_provider')]
final readonly class PageSitemapProvider implements SitemapProvider
{
    public function __construct(private PageRepository $pages, private SiteNavigation $site, private UrlGeneratorInterface $urls)
    {
    }

    public function entries(): iterable
    {
        $home = $this->site->homepageId();
        foreach ($this->pages->published() as $page) {
            if ($page->getPublishedSeo()['noIndex'] ?? false) {
                continue;
            }
            $url = $page->getId() === $home
                ? $this->urls->generate('app_home', [], UrlGeneratorInterface::ABSOLUTE_URL)
                : $this->urls->generate('public_page', ['slug' => $page->getPublishedSlug()], UrlGeneratorInterface::ABSOLUTE_URL);
            yield new SitemapEntry($url, $page->getPublishedUpdatedAt() ?? $page->getPublishedAt());
        }
    }
}
