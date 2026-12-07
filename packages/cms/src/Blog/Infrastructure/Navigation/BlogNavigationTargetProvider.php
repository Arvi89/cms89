<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Navigation;

use Cms89\Cms\Blog\Domain\Post;
use Cms89\Cms\Blog\Domain\PostStatus;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Content\Contracts\PageMissing;
use Cms89\Cms\Content\Contracts\PublishedPages;
use Cms89\Cms\Site\Contracts\NavigationTarget;
use Cms89\Cms\Site\Contracts\NavigationTargetProvider;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.navigation_target_provider')]
final readonly class BlogNavigationTargetProvider implements NavigationTargetProvider
{
    public function __construct(
        private EntityManagerInterface $em,
        private UrlGeneratorInterface $urls,
        private PublishedPages $pages,
        private PageEditor $editor,
    ) {
    }

    public function type(): string
    {
        return 'blog';
    }

    public function all(): array
    {
        $targets = [$this->index()];
        $rows = $this->em->getConnection()->iterateAssociative(
            'SELECT id, title, published_title, published_slug, status FROM blog_posts ORDER BY updated_at DESC, id DESC',
        );
        foreach ($rows as $row) {
            $targets[] = $this->target($row['id'], $row['title'], $row['published_title'], $row['published_slug'], PostStatus::from($row['status']));
        }

        return $targets;
    }

    public function find(string $id): ?NavigationTarget
    {
        if ('index' === $id) {
            return $this->index();
        }
        $post = $this->em->find(Post::class, $id);

        return null === $post ? null : $this->target(
            $post->getId(), $post->getTitle(), $post->getPublishedTitle(), $post->getPublishedSlug(), $post->getStatus(),
        );
    }

    private function index(): NavigationTarget
    {
        try {
            $page = $this->pages->byRouteKey('blog.index');

            return new NavigationTarget('blog', 'index', $page->title, $this->urls->generate('blog_index'), $this->urls->generate('admin_editor_edit', ['id' => $page->id]), selectable: false);
        } catch (PageMissing) {
            try {
                $page = $this->editor->getByRouteKey('blog.index');

                return new NavigationTarget('blog', 'index', $page->title, null, $this->urls->generate('admin_editor_edit', ['id' => $page->id]), 'draft', selectable: false);
            } catch (PageMissing) {
                return new NavigationTarget('blog', 'index', 'Blog', null, $this->urls->generate('admin_posts'), 'draft', selectable: false);
            }
        }
    }

    private function target(
        string $id,
        string $title,
        ?string $publishedTitle,
        ?string $publishedSlug,
        PostStatus $status,
    ): NavigationTarget {
        $published = PostStatus::Published === $status;

        return new NavigationTarget(
            'blog', $id, $published ? $publishedTitle ?? 'Untitled post' : $title,
            $published && null !== $publishedTitle && null !== $publishedSlug ? $this->urls->generate('blog_post', ['slug' => $publishedSlug]) : null,
            $this->urls->generate('admin_post_editor_edit', ['id' => $id]),
            $status->value,
        );
    }
}
