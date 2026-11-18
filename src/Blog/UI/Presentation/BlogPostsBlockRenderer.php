<?php

declare(strict_types=1);

namespace App\Blog\UI\Presentation;

use App\Blog\Application\PostFeedSettings;
use App\Blog\Application\PostQueries;
use App\Blog\Contracts\TaxonomyCatalog;
use App\Content\Contracts\BlockPresentation;
use App\Content\Contracts\DocumentFormat;
use App\Content\Contracts\DynamicBlockRenderer;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.document_block_renderer')]
final readonly class BlogPostsBlockRenderer implements DynamicBlockRenderer
{
    public function __construct(private PostQueries $posts, private UrlGeneratorInterface $urls, private TaxonomyCatalog $taxonomy, private DocumentFormat $documents)
    {
    }

    public function name(): string
    {
        return 'blog.posts';
    }

    public function present(array $settings, array $context): BlockPresentation
    {
        $settings = PostFeedSettings::normalize($settings);
        $page = $context['pageNumber'] ?? 1;
        if (!is_int($page) || $page < 1 || $page > 100000 || (!$settings['showPagination'] && $page > 1 && !($context['hasPagination'] ?? false))) {
            throw new NotFoundHttpException();
        }
        $page = $settings['showPagination'] ? $page : 1;
        $archive = $this->posts->published($page, $settings['pageSize'], $settings['categoryId'], $settings['tagId']);
        if ($page > 1 && [] === $archive->items) {
            throw new NotFoundHttpException();
        }
        $totalPages = $settings['showPagination'] ? max(1, (int) ceil($archive->total / $archive->perPage)) : 1;
        $base = $context['paginationUrl'] ?? $this->urls->generate('blog_index');
        $url = static fn (int $number): string => $number <= 1 ? $base : $base.(str_contains($base, '?') ? '&' : '?').'page='.$number;

        $terms = [];
        if ([] !== $archive->items) {
            foreach ($this->taxonomy->list() as $term) {
                $route = 'category' === $term->type ? 'blog_category' : 'blog_tag';
                $terms[$term->id] = [
                    'type' => $term->type, 'name' => $term->name, 'slug' => $term->slug,
                    'url' => $this->urls->generate($route, ['slug' => $term->slug]),
                ];
            }
        }
        $metadata = [];
        foreach ($archive->items as $post) {
            $categories = $tags = [];
            foreach ($post->taxonomyIds as $id) {
                if (!isset($terms[$id])) {
                    continue;
                }
                $term = $terms[$id];
                $item = ['name' => $term['name'], 'slug' => $term['slug'], 'url' => $term['url']];
                if ('category' === $term['type']) {
                    $categories[] = $item;
                } else {
                    $tags[] = $item;
                }
            }
            $words = preg_match_all('/[\\p{L}\\p{N}]+(?:[\\\'’][\\p{L}\\p{N}]+)*/u', $this->documents->plainText($post->document)) ?: 0;
            $metadata[$post->id] = [
                'categories' => $categories, 'tags' => $tags,
                'readingMinutes' => max(1, (int) ceil($words / 200)),
            ];
        }

        return new BlockPresentation('@blog/blocks/posts.html.twig', [
            'archive' => $archive,
            'settings' => $settings,
            'post_metadata' => $metadata,
            'total_pages' => $totalPages,
            'previous_url' => $page > 1 ? $url($page - 1) : null,
            'next_url' => $page < $totalPages ? $url($page + 1) : null,
        ]);
    }
}
