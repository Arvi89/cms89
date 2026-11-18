<?php

declare(strict_types=1);

namespace App\Blog\Infrastructure\Navigation;

use App\Blog\Domain\Post;
use App\Blog\Domain\PostRepository;
use App\Blog\Domain\PostStatus;
use App\Content\Contracts\PageEditor;
use App\Content\Contracts\PageMissing;
use App\Content\Contracts\PublishedPages;
use App\Site\Contracts\NavigationTarget;
use App\Site\Contracts\NavigationTargetProvider;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.navigation_target_provider')]
final readonly class BlogNavigationTargetProvider implements NavigationTargetProvider
{
    public function __construct(private PostRepository $posts, private UrlGeneratorInterface $urls, private PublishedPages $pages, private PageEditor $editor)
    {
    }

    public function type(): string
    {
        return 'blog';
    }

    public function all(): array
    {
        return [$this->index(), ...array_map($this->target(...), $this->posts->all())];
    }

    public function find(string $id): ?NavigationTarget
    {
        if ('index' === $id) {
            return $this->index();
        }
        $post = $this->posts->find($id);

        return null === $post ? null : $this->target($post);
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

    private function target(Post $post): NavigationTarget
    {
        $published = PostStatus::Published === $post->getStatus();

        return new NavigationTarget(
            'blog', $post->getId(), $published ? $post->getPublishedTitle() : $post->getTitle(),
            $published ? $this->urls->generate('blog_post', ['slug' => $post->getPublishedSlug()]) : null,
            $this->urls->generate('admin_post_editor_edit', ['id' => $post->getId()]),
            $published ? 'published' : 'draft',
        );
    }
}
