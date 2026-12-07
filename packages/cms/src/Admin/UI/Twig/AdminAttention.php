<?php

declare(strict_types=1);

namespace Cms89\Cms\Admin\UI\Twig;

use Cms89\Cms\Admin\Contracts\AttentionItem;
use Cms89\Cms\Admin\Contracts\AttentionProvider;
use Cms89\Cms\Plugins\Contracts\PluginListContext;
use Psr\Log\LoggerInterface;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Security\Core\Authorization\AuthorizationCheckerInterface;
use Twig\Attribute\AsTwigFunction;

final readonly class AdminAttention
{
    private const REQUEST_CACHE = '_cms89_admin_attention';

    /** @param iterable<AttentionProvider> $providers */
    public function __construct(
        #[AutowireIterator('cms89.admin_attention')] private iterable $providers,
        private AuthorizationCheckerInterface $security,
        private UrlGeneratorInterface $urls,
        private RequestStack $requests,
        private LoggerInterface $logger,
        private ?PluginListContext $pluginList = null,
    ) {
    }

    #[AsTwigFunction('admin_attention')]
    public function view(): array
    {
        $view = ['items' => [], 'queues' => 0, 'navigation' => [], 'plugins' => [], 'unavailable' => 0];
        if (!$this->security->isGranted('ROLE_ADMIN')) {
            return $view;
        }
        $request = $this->requests->getMainRequest();
        if ($request?->attributes->has(self::REQUEST_CACHE)) {
            return $request->attributes->get(self::REQUEST_CACHE);
        }
        $seen = [];
        $pluginContext = $this->pluginList?->parameters() ?? [];
        foreach ($this->providers as $provider) {
            try {
                $items = [];
                $providerIds = [];
                foreach ($provider->items() as $item) {
                    if (0 === $item->count) {
                        continue;
                    }
                    if (isset($seen[$item->id]) || isset($providerIds[$item->id])) {
                        throw new \LogicException('Duplicate administration attention item.');
                    }
                    $providerIds[$item->id] = true;
                    $parameters = null === $item->pluginId ? $item->parameters : $item->parameters + $pluginContext;
                    $items[] = [
                        'id' => $item->id, 'label' => $item->label, 'count' => $item->count,
                        'description' => $item->description, 'url' => $this->urls->generate($item->route, $parameters),
                        'navigationRoute' => $item->navigationRoute ?? $item->route, 'pluginId' => $item->pluginId,
                        'routeMatch' => $this->routeMatch($item, $request),
                    ];
                }
                foreach ($items as $item) {
                    $seen[$item['id']] = true;
                    $view['items'][] = $item;
                    $route = $item['navigationRoute'];
                    $view['navigation'][$route] = ($view['navigation'][$route] ?? 0) + $item['count'];
                    if (null !== $item['pluginId']) {
                        $view['plugins'][$item['pluginId']][] = $item;
                    }
                }
            } catch (\Throwable) {
                ++$view['unavailable'];
                // Provider diagnostics can contain private data or credentials.
                $this->logger->warning('An administration review count could not be loaded.', ['provider' => $provider::class]);
            }
        }
        $view['queues'] = count($view['items']);
        $request?->attributes->set(self::REQUEST_CACHE, $view);

        return $view;
    }

    /** Prefer the most specific matching queue when several filters share a route. */
    private function routeMatch(AttentionItem $item, ?Request $request): int
    {
        if (null === $request || $request->attributes->get('_route') !== $item->route) {
            return 0;
        }
        $path = $request->attributes->all('_route_params');
        $expected = $item->parameters;
        if (!array_key_exists('page', $path)) {
            unset($expected['page']);
        }
        $actual = $path + $request->query->all();
        foreach ($expected as $name => $value) {
            if (!is_scalar($actual[$name] ?? null) || (string) $actual[$name] !== (string) $value) {
                return 0;
            }
        }

        return 1 + count($expected);
    }
}
