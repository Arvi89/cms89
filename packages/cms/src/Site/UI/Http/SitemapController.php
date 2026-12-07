<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\UI\Http;

use Cms89\Cms\Site\Contracts\SitemapProvider;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class SitemapController extends AbstractController
{
    /** @param iterable<SitemapProvider> $providers */
    public function __construct(#[AutowireIterator('app.sitemap_provider')] private readonly iterable $providers)
    {
    }

    #[Route('/sitemap.xml', name: 'site_sitemap', methods: ['GET'])]
    public function index(): Response
    {
        $entries = [];
        foreach ($this->providers as $provider) {
            foreach ($provider->entries() as $entry) {
                $entries[$entry->url] = $entry;
                if (count($entries) >= 50000) {
                    break 2;
                }
            }
        }

        return $this->render('@site/sitemap.xml.twig', ['entries' => $entries], new Response(headers: ['Content-Type' => 'application/xml; charset=UTF-8']));
    }
}
