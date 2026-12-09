<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Http;

use Cms89\Cms\Blog\Contracts\BlogRoutes;
use Cms89\Cms\Blog\Contracts\TaxonomyCatalog;
use Cms89\Cms\Blog\UI\Presentation\BlogPostsBlockRenderer;
use Cms89\Cms\Site\Contracts\InSiteLanguage;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\Routing\Attribute\Route;

#[InSiteLanguage]
final class TaxonomyArchiveController extends AbstractController
{
    #[Route('/{blog}/category/{slug}', name: 'blog_category', methods: ['GET'], requirements: [BlogRoutes::PARAMETER => BlogRoutes::ADDRESS, 'slug' => '[a-z0-9]+(?:-[a-z0-9]+)*'], condition: BlogRoutes::CONDITION, priority: BlogRoutes::PRIORITY)]
    public function category(
        string $slug,
        TaxonomyCatalog $terms,
        BlogPostsBlockRenderer $renderer,
        #[MapQueryString] BlogQuery $query = new BlogQuery(),
    ): Response {
        return $this->archive('category', $slug, $terms, $renderer, $query);
    }

    #[Route('/{blog}/tag/{slug}', name: 'blog_tag', methods: ['GET'], requirements: [BlogRoutes::PARAMETER => BlogRoutes::ADDRESS, 'slug' => '[a-z0-9]+(?:-[a-z0-9]+)*'], condition: BlogRoutes::CONDITION, priority: BlogRoutes::PRIORITY)]
    public function tag(
        string $slug,
        TaxonomyCatalog $terms,
        BlogPostsBlockRenderer $renderer,
        #[MapQueryString] BlogQuery $query = new BlogQuery(),
    ): Response {
        return $this->archive('tag', $slug, $terms, $renderer, $query);
    }

    private function archive(
        string $type,
        string $slug,
        TaxonomyCatalog $terms,
        BlogPostsBlockRenderer $renderer,
        BlogQuery $query,
    ): Response {
        $term = $terms->bySlug($type, $slug) ?? throw $this->createNotFoundException();
        $route = 'category' === $type ? 'blog_category' : 'blog_tag';
        $view = $renderer->present([$type.'Id' => $term->id], ['pageNumber' => $query->page, 'paginationUrl' => $this->generateUrl($route, ['slug' => $slug])]);

        return $this->render('@blog/public/taxonomy.html.twig', ['term' => $term, 'archive_route' => $route, 'page_number' => $query->page, 'feed_template' => $view->template, ...$view->parameters]);
    }
}
