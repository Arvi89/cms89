<?php

declare(strict_types=1);

namespace Cms89\Cms\Search\Infrastructure\Navigation;

use Cms89\Cms\Site\Contracts\NavigationTarget;
use Cms89\Cms\Site\Contracts\NavigationTargetProvider;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

#[AutoconfigureTag('app.navigation_target_provider')]
final readonly class SearchNavigationTargetProvider implements NavigationTargetProvider
{
    public function __construct(private UrlGeneratorInterface $urls)
    {
    }

    public function type(): string
    {
        return 'search';
    }

    public function all(): array
    {
        return [$this->find('index')];
    }

    public function find(string $id): ?NavigationTarget
    {
        return 'index' === $id ? new NavigationTarget('search', 'index', 'Search the site', $this->urls->generate('site_search')) : null;
    }
}
