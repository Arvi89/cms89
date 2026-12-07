<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\Navigation;

use Cms89\Cms\Content\Domain\Page;
use Cms89\Cms\Content\Domain\PageStatus;
use Cms89\Cms\Site\Contracts\SitemapEntry;
use Cms89\Cms\Site\Contracts\SitemapProvider;
use Cms89\Cms\Site\Contracts\SiteNavigation;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Query;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.sitemap_provider')]
final readonly class PageSitemapProvider implements SitemapProvider
{
    public function __construct(
        private EntityManagerInterface $em,
        private SiteNavigation $site,
        private UrlGeneratorInterface $urls,
    ) {
    }

    public function entries(): iterable
    {
        $home = $this->site->homepageId();
        $query = $this->em->createQueryBuilder()
            ->select('p.id AS id, p.publishedSlug AS slug, p.publishedSeo AS seo, p.publishedUpdatedAt AS updatedAt, p.publishedAt AS publishedAt')
            ->from(Page::class, 'p')
            ->where('p.status = :published AND p.publishedSlug IS NOT NULL')
            ->setParameter('published', PageStatus::Published->value)
            ->orderBy('p.publishedAt', 'DESC')
            ->getQuery();

        // Stream just the published sitemap fields instead of hydrating Page documents.
        foreach ($query->toIterable([], Query::HYDRATE_ARRAY) as $page) {
            if ($page['seo']['noIndex'] ?? false) {
                continue;
            }
            $url = $page['id'] === $home
                ? $this->urls->generate('cms89_home', [], UrlGeneratorInterface::ABSOLUTE_URL)
                : $this->urls->generate('public_page', ['slug' => $page['slug']], UrlGeneratorInterface::ABSOLUTE_URL);
            yield new SitemapEntry($url, $page['updatedAt'] ?? $page['publishedAt']);
        }
    }
}
