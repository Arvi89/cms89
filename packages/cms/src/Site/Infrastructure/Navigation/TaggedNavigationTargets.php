<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Infrastructure\Navigation;

use Cms89\Cms\Site\Application\NavigationTargets;
use Cms89\Cms\Site\Contracts\NavigationTarget;
use Cms89\Cms\Site\Contracts\NavigationTargetProvider;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

#[AsAlias(NavigationTargets::class)]
final readonly class TaggedNavigationTargets implements NavigationTargets
{
    /** @var array<string, NavigationTargetProvider> */
    private array $providers;

    /** @param iterable<NavigationTargetProvider> $providers */
    public function __construct(#[AutowireIterator('app.navigation_target_provider')] iterable $providers)
    {
        $indexed = [];
        foreach ($providers as $provider) {
            $type = $provider->type();
            if (!preg_match('/^[a-z][a-z0-9_-]{0,49}$/D', $type) || in_array($type, ['url', 'group'], true) || isset($indexed[$type])) {
                throw new \LogicException('Navigation providers need a unique, non-reserved type.');
            }
            $indexed[$type] = $provider;
        }
        $this->providers = $indexed;
    }

    public function all(): array
    {
        $result = [];
        foreach ($this->providers as $provider) {
            $result = [...$result, ...$provider->all()];
        }

        return $result;
    }

    public function find(string $type, string $id): ?NavigationTarget
    {
        return isset($this->providers[$type]) ? $this->providers[$type]->find($id) : null;
    }
}
