<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\UI\Http;

use Cms89\Cms\Blog\Application\SeriesQueries;
use Cms89\Cms\Blog\Contracts\BlogRoutes;
use Cms89\Cms\Site\Contracts\InSiteLanguage;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[InSiteLanguage]
final class SeriesController extends AbstractController
{
    #[Route('/{blog}/series/{slug}', name: 'blog_series', methods: ['GET'], requirements: [BlogRoutes::PARAMETER => BlogRoutes::ADDRESS, 'slug' => '[a-z0-9]+(?:-[a-z0-9]+)*'], condition: BlogRoutes::CONDITION, priority: BlogRoutes::PRIORITY)]
    public function show(string $slug, SeriesQueries $series): Response
    {
        $view = $series->bySlug($slug);
        if (null === $view) {
            throw $this->createNotFoundException();
        }

        return $this->render('@blog/public/series.html.twig', $view);
    }
}
