<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\Themes;

use Cms89\Cms\Site\Contracts\SiteNavigation;
use Cms89\Cms\Themes\Contracts\ThemePreviewTarget;
use Cms89\Cms\Themes\Contracts\ThemePreviewTargetProvider;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.theme_preview_targets')]
final readonly class PageThemePreviewTargets implements ThemePreviewTargetProvider
{
    public function __construct(
        private Connection $connection,
        private SiteNavigation $site,
        private UrlGeneratorInterface $urls,
    ) {
    }

    public function targets(): array
    {
        $query = $this->connection->createQueryBuilder()
            ->select('id', 'published_title', 'published_slug')
            ->from('content_pages')
            ->where("status = 'published'")
            ->andWhere('published_title IS NOT NULL')
            ->andWhere('published_slug IS NOT NULL')
            ->andWhere('published_at IS NOT NULL')
            ->andWhere('route_key IS NULL')
            ->orderBy('published_at', 'DESC')->addOrderBy('id', 'DESC')
            ->setMaxResults(10);
        if (null !== ($home = $this->site->homepageId())) {
            $query->andWhere('id <> :home')->setParameter('home', $home);
        }

        return array_map(
            fn (array $page): ThemePreviewTarget => new ThemePreviewTarget(
                'page-'.$page['id'], 'Page: '.$page['published_title'],
                $this->urls->generate('public_page', ['slug' => $page['published_slug']]),
            ),
            $query->executeQuery()->fetchAllAssociative(),
        );
    }
}
