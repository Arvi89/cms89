<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\Documents;

use Cms89\Cms\Content\Contracts\EditorBlockCatalog;
use Cms89\Cms\Content\Contracts\EditorBlockProvider;
use Cms89\Cms\Plugins\Contracts\PluginContribution;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

#[AsAlias(EditorBlockCatalog::class)]
final readonly class RegisteredEditorBlocks implements EditorBlockCatalog
{
    /** @param iterable<EditorBlockProvider> $providers */
    public function __construct(
        #[AutowireIterator('app.editor_block_provider')] private iterable $providers,
        private PluginManager $plugins,
    ) {
    }

    public function all(): array
    {
        $blocks = [];
        foreach ($this->providers as $provider) {
            if ($provider instanceof PluginContribution && !$this->plugins->isEnabled($provider->pluginId())) {
                continue;
            }
            foreach ($provider->blocks() as $block) {
                $name = $block['name'] ?? '';
                if (!is_string($name) || !preg_match('/^[a-z][a-z0-9_.-]{0,79}$/D', $name) || isset($blocks[$name])) {
                    throw new \LogicException('Invalid or duplicate editor block: '.(is_string($name) ? $name : 'unknown'));
                }
                $blocks[$name] = $block;
            }
        }

        return array_values($blocks);
    }
}
