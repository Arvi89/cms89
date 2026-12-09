<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\UI\Http;

use Cms89\Cms\Content\Contracts\HomepageFallback;
use Cms89\Cms\Content\Contracts\PageMissing;
use Cms89\Cms\Content\Contracts\PagePresentations;
use Cms89\Cms\Content\Contracts\PublishedPages;
use Cms89\Cms\Site\Contracts\InSiteLanguage;
use Cms89\Cms\Site\Contracts\SiteNavigation;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryString;
use Symfony\Component\Routing\Attribute\Route;

#[InSiteLanguage]
final class PublicPageController extends AbstractController
{
    /** @param iterable<HomepageFallback> $fallbacks */
    public function __construct(#[AutowireIterator('app.homepage_fallback')] private readonly iterable $fallbacks)
    {
    }

    #[Route('/', name: 'cms89_home', methods: ['GET'])]
    public function home(
        PublishedPages $pages,
        SiteNavigation $site,
        PagePresentations $views,
        #[MapQueryString] PageQuery $query = new PageQuery(),
    ): Response {
        $id = $site->homepageId();
        if (null !== $id) {
            try {
                $view = $views->present($pages->byId($id), true, $query->page);

                return $this->render($view->template, [...$view->parameters, 'page_number' => $query->page]);
            } catch (PageMissing) {
                // A concurrent unpublish/delete must never expose draft content.
            }
        }

        foreach ($this->fallbacks as $fallback) {
            if (null !== $page = $fallback->page()) {
                $view = $views->present($page, true, $query->page);

                return $this->render($view->template, [...$view->parameters, 'page_number' => $query->page, 'homepage_fallback' => true]);
            }
        }

        return $this->render('@content/public/index.html.twig');
    }

    #[Route('/{slug}', name: 'public_page', methods: ['GET'], priority: -100, requirements: ['slug' => '[a-z0-9]+(?:-[a-z0-9]+)*'])]
    public function show(
        string $slug,
        PublishedPages $pages,
        SiteNavigation $site,
        PagePresentations $views,
        #[MapQueryString] PageQuery $query = new PageQuery(),
    ): Response {
        try {
            $page = $pages->bySlug($slug);
        } catch (PageMissing) {
            throw $this->createNotFoundException();
        }

        if ($site->homepageId() === $page->id) {
            $response = $this->redirectToRoute('cms89_home', $query->page > 1 ? ['page' => $query->page] : [], Response::HTTP_FOUND);
            $response->headers->set('Cache-Control', 'no-store');

            return $response;
        }

        $view = $views->present($page, false, $query->page);

        return $this->render($view->template, [...$view->parameters, 'page_number' => $query->page]);
    }
}
