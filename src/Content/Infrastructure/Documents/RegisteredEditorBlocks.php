<?php

declare(strict_types=1);

namespace App\Content\Infrastructure\Documents;

use App\Content\Contracts\EditorBlockCatalog;
use App\Content\Contracts\EditorBlockProvider;
use App\Plugins\Contracts\PluginContribution;
use App\Plugins\Contracts\PluginManager;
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
