<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Http;

use Cms89\Cms\Blog\Contracts\BlogRoutes;
use Cms89\Cms\Blog\Contracts\PostMissing;
use Cms89\Cms\Blog\UI\Presentation\BlogPagePresentationProvider;
use Cms89\Cms\Content\Contracts\PageMissing;
use Cms89\Cms\Content\Contracts\PublishedPages;
use Cms89\Cms\Site\Contracts\InSiteLanguage;
use Cms89\Cms\Site\Contracts\SiteNavigation;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\Routing\Attribute\Route;

#[InSiteLanguage]
final class PublicBlogController extends AbstractController
{
    #[Route('/{blog}', name: 'blog_index', methods: ['GET'], requirements: [BlogRoutes::PARAMETER => BlogRoutes::ADDRESS], condition: BlogRoutes::CONDITION, priority: BlogRoutes::PRIORITY)]
    public function index(
        PublishedPages $pages,
        BlogPagePresentationProvider $presentation,
        SiteNavigation $site,
        #[MapQueryString] BlogQuery $query = new BlogQuery(),
    ): Response {
        try {
            $page = $pages->byRouteKey('blog.index');
        } catch (PageMissing) {
            throw $this->createNotFoundException();
        }
        if ($site->homepageId() === $page->id) {
            $response = $this->redirectToRoute('cms89_home', $query->page > 1 ? ['page' => $query->page] : [], Response::HTTP_FOUND);
            $response->headers->set('Cache-Control', 'no-store');

            return $response;
        }
        $view = $presentation->present($page, false, $query->page);

        return $this->render($view->template, $view->parameters);
    }

    #[Route('/{blog}/{slug}', name: 'blog_post', methods: ['GET'], requirements: [BlogRoutes::PARAMETER => BlogRoutes::ADDRESS, 'slug' => '[a-z0-9]+(?:-[a-z0-9]+)*'], condition: BlogRoutes::CONDITION, priority: BlogRoutes::PRIORITY)]
    public function show(
        string $slug,
        Request $request,
        PostPage $page,
        #[MapQueryString] BlogQuery $feedQuery = new BlogQuery(),
    ): Response {
        try {
            return $page->render($slug, $request, feedPage: $feedQuery->page);
        } catch (PostMissing) {
            throw $this->createNotFoundException();
        }
    }
}
