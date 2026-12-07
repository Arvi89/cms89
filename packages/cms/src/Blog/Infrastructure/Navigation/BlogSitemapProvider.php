<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Navigation;

use Cms89\Cms\Blog\Domain\Post;
use Cms89\Cms\Blog\Domain\PostStatus;
use Cms89\Cms\Blog\Domain\PostTaxonomyReference;
use Cms89\Cms\Blog\Domain\TaxonomyTerm;
use Cms89\Cms\Site\Contracts\SitemapEntry;
use Cms89\Cms\Site\Contracts\SitemapProvider;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Query;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.sitemap_provider')]
final readonly class BlogSitemapProvider implements SitemapProvider
{
    public function __construct(private EntityManagerInterface $em, private UrlGeneratorInterface $urls)
    {
    }

    public function entries(): iterable
    {
        $posts = $this->em->createQueryBuilder()
            ->select('p.publishedSlug AS slug', 'p.publishedSeo AS seo', 'p.publishedUpdatedAt AS updatedAt', 'p.publishedAt AS publishedAt')
            ->from(Post::class, 'p')
            ->where('p.status = :published AND p.publishedSlug IS NOT NULL')
            ->setParameter('published', PostStatus::Published)
            ->orderBy('p.publishedAt', 'DESC')->addOrderBy('p.id', 'DESC')
            ->getQuery();
        foreach ($posts->toIterable([], Query::HYDRATE_ARRAY) as $post) {
            if (!($post['seo']['noIndex'] ?? false)) {
                yield new SitemapEntry(
                    $this->urls->generate('blog_post', ['slug' => $post['slug']], UrlGeneratorInterface::ABSOLUTE_URL),
                    $post['updatedAt'] ?? $post['publishedAt'],
                );
            }
        }

        $publishedReference = $this->em->createQueryBuilder()
            ->select('1')->from(PostTaxonomyReference::class, 'reference')
            ->innerJoin(Post::class, 'live', 'ON', 'live.id = reference.postId')
            ->where('reference.termId = term.id AND reference.published = true AND live.status = :published');
        $terms = $this->em->createQueryBuilder()
            ->select('term.type AS termType', 'term.slug AS slug')->from(TaxonomyTerm::class, 'term')
            ->where('EXISTS ('.$publishedReference->getDQL().')')
            ->setParameter('published', PostStatus::Published)
            ->orderBy('term.type', 'ASC')->addOrderBy('term.name', 'ASC')
            ->getQuery();
        foreach ($terms->toIterable([], Query::HYDRATE_ARRAY) as $term) {
            $route = 'category' === $term['termType'] ? 'blog_category' : 'blog_tag';
            yield new SitemapEntry($this->urls->generate($route, ['slug' => $term['slug']], UrlGeneratorInterface::ABSOLUTE_URL));
        }
    }
}
