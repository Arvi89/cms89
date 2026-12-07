<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Themes;

use Cms89\Cms\Blog\Application\BlogDiscovery;
use Cms89\Cms\Content\Contracts\PageMissing;
use Cms89\Cms\Content\Contracts\PublishedPages;
use Cms89\Cms\Site\Contracts\SiteNavigation;
use Cms89\Cms\Themes\Contracts\ThemePreviewTarget;
use Cms89\Cms\Themes\Contracts\ThemePreviewTargetProvider;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.theme_preview_targets')]
final readonly class BlogThemePreviewTargets implements ThemePreviewTargetProvider
{
    public function __construct(
        private BlogDiscovery $posts,
        private PublishedPages $pages,
        private SiteNavigation $site,
        private UrlGeneratorInterface $urls,
    ) {
    }

    public function targets(): array
    {
        $targets = [];
        try {
            $archive = $this->pages->byRouteKey('blog.index');
            if ($archive->id !== $this->site->homepageId()) {
                $targets[] = new ThemePreviewTarget('blog-index', 'Blog: '.$archive->title, $this->urls->generate('blog_index'));
            }
        } catch (PageMissing) {
            // An unpublished feature page is not a preview destination.
        }

        return [...$targets, ...array_map(
            fn ($post): ThemePreviewTarget => new ThemePreviewTarget('post-'.$post->id, 'Post: '.$post->title, $this->urls->generate('blog_post', ['slug' => $post->slug])),
            $this->posts->recent(10),
        )];
    }
}
