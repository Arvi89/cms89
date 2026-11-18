<?php

declare(strict_types=1);

namespace App\Site\UI\Twig;

use App\Site\Contracts\SiteConfiguration;
use App\Site\Contracts\SiteIdentityProvider;
use App\Site\Contracts\SiteNavigation;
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

    /** @return list<array{id: string, label: string, url: ?string, children: array, active: bool, branchActive: bool}> */
    #[AsTwigFunction('site_menu')]
    public function menu(): array
    {
        $request = $this->requests->getCurrentRequest();
        $current = null === $request ? '' : $request->getBaseUrl().$request->getPathInfo();

        return $this->markActive($this->navigation->primary($this->urls->generate('app_home')), $current);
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

    private function markActive(array $items, string $current): array
    {
        foreach ($items as &$item) {
            $item['children'] = $this->markActive($item['children'], $current);
            $item['active'] = null !== $item['url'] && $item['url'] === $current;
            $item['branchActive'] = $item['active'] || array_any($item['children'], static fn (array $child): bool => $child['branchActive']);
        }

        return $items;
    }
}
