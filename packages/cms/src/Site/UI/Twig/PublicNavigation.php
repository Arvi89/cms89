<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\UI\Twig;

use Cms89\Cms\Site\Contracts\SiteConfiguration;
use Cms89\Cms\Site\Contracts\SiteIdentityProvider;
use Cms89\Cms\Site\Contracts\SiteNavigation;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Twig\Attribute\AsTwigFunction;

final readonly class PublicNavigation
{
    public function __construct(
        private SiteNavigation $navigation,
        private SiteConfiguration $configuration,
        private UrlGeneratorInterface $urls,
        private RequestStack $requests,
        private SiteIdentityProvider $identityProvider,
    ) {
    }

    /**
     * @param list<array{label: string, url: ?string}> $breadcrumbs
     *
     * @return list<array{id: string, label: string, url: ?string, children: array, active: bool, branchActive: bool}>
     */
    #[AsTwigFunction('site_menu')]
    public function menu(array $breadcrumbs = []): array
    {
        $request = $this->requests->getCurrentRequest();
        $current = null === $request ? '' : $request->getBaseUrl().$request->getPathInfo();

        $home = $this->urls->generate('cms89_home');
        $locations = array_column($breadcrumbs, 'url');
        if (is_string($mount = $request?->attributes->get('_cms89_block_page_url'))) {
            $locations[] = $mount;
        }
        $locations = array_filter($locations, static fn (?string $url): bool => null !== $url && $home !== $url);

        return $this->markActive($this->navigation->primary($home), $current, $locations);
    }

    #[AsTwigFunction('site_homepage_id')]
    public function homepageId(): ?string
    {
        return $this->configuration->get()->homepageId;
    }

    #[AsTwigFunction('site_identity')]
    public function identity(): array
    {
        return $this->identityProvider->get();
    }

    /** The public website's language, 'en' or 'fr', without building the whole identity: for text inside loops and macros. */
    #[AsTwigFunction('site_language')]
    public function language(): string
    {
        return $this->identityProvider->language();
    }

    private function markActive(array $items, string $current, array $locations): array
    {
        foreach ($items as &$item) {
            $item['children'] = $this->markActive($item['children'], $current, $locations);
            $item['active'] = null !== $item['url'] && $item['url'] === $current;
            $item['branchActive'] = $item['active'] || in_array($item['url'], $locations, true) || array_any($item['children'], static fn (array $child): bool => $child['branchActive']);
        }

        return $items;
    }
}
