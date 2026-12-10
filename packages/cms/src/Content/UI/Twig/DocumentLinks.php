<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\UI\Twig;

use Symfony\Component\HttpFoundation\RequestStack;
use Twig\Attribute\AsTwigFunction;

/** Tells links that leave the site from links to its own pages, so themes can mark only the former. */
final readonly class DocumentLinks
{
    public function __construct(private RequestStack $requests)
    {
    }

    /**
     * A web address on another host leaves the site; paths, anchors, mail links and full addresses of the
     * site itself (with or without "www.") stay. Without a request every web address counts as leaving.
     */
    #[AsTwigFunction('document_link_leaves_site')]
    public function leavesSite(?string $href): bool
    {
        $parts = parse_url(trim((string) $href));
        if (false === $parts || !isset($parts['host']) || !in_array(strtolower($parts['scheme'] ?? 'https'), ['http', 'https'], true)) {
            return false;
        }
        $site = $this->requests->getMainRequest()?->getHost();

        return null === $site || $this->bare($parts['host']) !== $this->bare($site);
    }

    private function bare(string $host): string
    {
        $host = strtolower(rtrim($host, '.'));

        return str_starts_with($host, 'www.') ? substr($host, 4) : $host;
    }
}
