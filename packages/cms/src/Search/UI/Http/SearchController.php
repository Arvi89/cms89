<?php

declare(strict_types=1);

namespace Cms89\Cms\Search\UI\Http;

use Cms89\Cms\Search\Application\RegisteredSiteSearch;
use Cms89\Cms\Search\Contracts\SearchPage;
use Cms89\Cms\Site\Contracts\InSiteLanguage;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\Routing\Attribute\Route;

#[InSiteLanguage]
final class SearchController extends AbstractController
{
    #[Route('/search/results', name: 'site_search', methods: ['GET'])]
    public function __invoke(
        RegisteredSiteSearch $search,
        #[MapQueryString(validationFailedStatusCode: Response::HTTP_BAD_REQUEST)] SearchQuery $query = new SearchQuery(),
    ): Response {
        try {
            $results = $search->search($query->q, $query->type, $query->page);
        } catch (\InvalidArgumentException $error) {
            throw new BadRequestHttpException($error->getMessage(), $error);
        }
        if ($results->page > 1 && [] === $results->items) {
            throw $this->createNotFoundException('Choose a page within the search results.');
        }
        $pages = min(SearchPage::MAX_PAGES, max(1, (int) ceil($results->total / $results->perPage)));
        $parameters = ['q' => $results->query, 'type' => $results->type];

        return $this->render('@search/public/search.html.twig', [
            'archive' => $results, 'search_types' => $search->types(), 'total_pages' => $pages,
            'limited' => $results->total > SearchPage::MAX_PAGES * $results->perPage,
            'previous_url' => $results->page > 1 ? $this->generateUrl('site_search', [...$parameters, 'page' => $results->page - 1]) : null,
            'next_url' => $results->page < $pages ? $this->generateUrl('site_search', [...$parameters, 'page' => $results->page + 1]) : null,
        ], new Response(headers: ['X-Robots-Tag' => 'noindex, follow']));
    }
}
