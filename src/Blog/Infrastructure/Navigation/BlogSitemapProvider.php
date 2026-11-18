<?php

declare(strict_types=1);

namespace App\Blog\Infrastructure\Navigation;

use App\Blog\Contracts\TaxonomyCatalog;
use App\Blog\Domain\PostRepository;
use App\Site\Contracts\SitemapEntry;
use App\Site\Contracts\SitemapProvider;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.sitemap_provider')]
final readonly class BlogSitemapProvider implements SitemapProvider
{
    public function __construct(private PostRepository $posts, private TaxonomyCatalog $terms, private UrlGeneratorInterface $urls)
    {
    }

    public function entries(): iterable
    {
        for ($offset = 0; $offset < 50000; $offset += 500) {
            $posts = $this->posts->published($offset, 500);
            foreach ($posts as $post) {
                if (!($post->getPublishedSeo()['noIndex'] ?? false)) {
                    yield new SitemapEntry($this->urls->generate('blog_post', ['slug' => $post->getPublishedSlug()], UrlGeneratorInterface::ABSOLUTE_URL), $post->getPublishedUpdatedAt() ?? $post->getPublishedAt());
                }
            }
            if (count($posts) < 500) {
                break;
            }
        }
        foreach ($this->terms->list() as $term) {
            $count = $this->posts->publishedCount('category' === $term->type ? $term->id : null, 'tag' === $term->type ? $term->id : null);
            if ($count > 0) {
                yield new SitemapEntry($this->urls->generate('category' === $term->type ? 'blog_category' : 'blog_tag', ['slug' => $term->slug], UrlGeneratorInterface::ABSOLUTE_URL));
            }
        }
    }
}
