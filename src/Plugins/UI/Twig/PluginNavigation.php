<?php

declare(strict_types=1);

namespace App\Plugins\UI\Twig;

use App\Plugins\Contracts\PluginManager;
use Symfony\Component\Routing\Exception\RouteNotFoundException;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Twig\Attribute\AsTwigFunction;

final readonly class PluginNavigation
{
    public function __construct(private PluginManager $plugins, private UrlGeneratorInterface $urls)
    {
    }

    /** @return list<array{path: string, version: string}> */
    #[AsTwigFunction('plugin_styles')]
    public function styles(bool $includeDisabled = false): array
    {
        $styles = [];
        foreach ($this->plugins->all() as $plugin) {
            if (!$includeDisabled && !$this->plugins->isEnabled($plugin->id)) {
                continue;
            }
            foreach ($plugin->stylesheets as $stylesheet) {
                $styles[$stylesheet] = ['path' => $stylesheet, 'version' => $plugin->pluginVersion];
            }
        }

        return array_values($styles);
    }

    #[AsTwigFunction('plugin_admin_links')]
    public function links(): array
    {
        $links = [];
        foreach ($this->plugins->all() as $plugin) {
            if (null !== $plugin->settingsRoute) {
                try {
                    $url = $this->urls->generate($plugin->settingsRoute);
                } catch (RouteNotFoundException) {
                    continue;
                }
                $links[] = ['id' => $plugin->id, 'name' => $plugin->name, 'route' => $plugin->settingsRoute, 'url' => $url, 'enabled' => $plugin->enabled];
            }
        }

        return $links;
    }
}
