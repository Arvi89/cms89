<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Infrastructure\Routing;

use Cms89\Cms\Plugins\Contracts\PluginBundle;
use Symfony\Component\Config\Loader\Loader;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;
use Symfony\Component\HttpKernel\KernelInterface;
use Symfony\Component\Routing\RouteCollection;

#[AutoconfigureTag('routing.loader')]
final class PluginRoutesLoader extends Loader
{
    public function __construct(private readonly KernelInterface $kernel)
    {
        parent::__construct();
    }

    public function load(mixed $resource, ?string $type = null): RouteCollection
    {
        $routes = new RouteCollection();
        foreach ($this->kernel->getBundles() as $bundle) {
            if ($bundle instanceof PluginBundle && is_file($file = $bundle->getPath().'/config/routes.php')) {
                $routes->addCollection($this->import($file, 'php'));
            }
        }

        return $routes;
    }

    public function supports(mixed $resource, ?string $type = null): bool
    {
        return 'cms89_plugins' === $type;
    }
}
