<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Http;

use Cms89\Cms\Blog\Application\BlogDiscovery;
use Cms89\Cms\Blog\Contracts\BlogRoutes;
use Cms89\Cms\Site\Contracts\InSiteLanguage;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\Routing\Attribute\Route;

#[InSiteLanguage]
final class PostSearchController extends AbstractController
{
    #[Route('/{blog}/search/results', name: 'blog_search', methods: ['GET'], requirements: [BlogRoutes::PARAMETER => BlogRoutes::ADDRESS], condition: BlogRoutes::CONDITION, priority: BlogRoutes::PRIORITY)]
    public function __invoke(
        BlogDiscovery $discovery,
        #[MapQueryString(validationFailedStatusCode: Response::HTTP_BAD_REQUEST)] PostSearchQuery $query = new PostSearchQuery(),
    ): Response {
        $results = $discovery->search($query->q, $query->page);
        if ($results->page > 1 && [] === $results->items) {
            throw $this->createNotFoundException();
        }
        $pages = max(1, (int) ceil($results->total / $results->perPage));

        return $this->render('@blog/public/search.html.twig', [
            'archive' => $results,
            'total_pages' => $pages,
            'previous_url' => $results->page > 1 ? $this->generateUrl('blog_search', ['q' => $results->query, 'page' => $results->page - 1]) : null,
            'next_url' => $results->page < $pages ? $this->generateUrl('blog_search', ['q' => $results->query, 'page' => $results->page + 1]) : null,
            'settings' => ['layout' => 'list', 'columns' => 1, 'showImage' => false, 'showDate' => true, 'showExcerpt' => true, 'showPagination' => true],
        ]);
    }
}
