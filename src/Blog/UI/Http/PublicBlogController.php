<?php

declare(strict_types=1);

namespace App\Blog\UI\Http;

use App\Blog\Contracts\PostMissing;
use App\Blog\UI\Presentation\BlogPagePresentationProvider;
use App\Content\Contracts\PageMissing;
use App\Content\Contracts\PublishedPages;
use App\Site\Contracts\SiteNavigation;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\Routing\Attribute\Route;

final class PublicBlogController extends AbstractController
{
    #[Route('/blog', name: 'blog_index', methods: ['GET'])]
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
            $response = $this->redirectToRoute('app_home', $query->page > 1 ? ['page' => $query->page] : [], Response::HTTP_FOUND);
            $response->headers->set('Cache-Control', 'no-store');

            return $response;
        }
        $view = $presentation->present($page, false, $query->page);

        return $this->render($view->template, $view->parameters);
    }

    #[Route('/blog/{slug}', name: 'blog_post', methods: ['GET'], requirements: ['slug' => '[a-z0-9]+(?:-[a-z0-9]+)*'])]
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
