<?php

declare(strict_types=1);

namespace App\Plugins\Application;

use App\Plugins\Contracts\PluginActivationCheck;
use App\Plugins\Contracts\PluginConflict;
use App\Plugins\Contracts\PluginDefinition;
use App\Plugins\Contracts\PluginManager;
use App\Plugins\Contracts\PluginMissing;
use App\Plugins\Contracts\PluginProvider;
use App\Plugins\Contracts\PluginView;
use App\Plugins\Domain\PluginState;
use App\Plugins\Domain\PluginStateRepository;
use App\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;
use Symfony\Component\Lock\LockFactory;

#[AsAlias(PluginManager::class)]
final readonly class ManagePlugins implements PluginManager
{
    /** @var array<string, PluginProvider> */
    private array $providers;
    /** @var array<string, PluginDefinition> */
    private array $definitions;

    public function __construct(
        #[AutowireIterator('cms89.plugin')] iterable $providers,
        private PluginStateRepository $states,
        private LockFactory $locks,
    ) {
        $registered = $definitions = [];
        foreach ($providers as $provider) {
            $definition = $provider->definition();
            if (isset($registered[$definition->id])) {
                throw new \LogicException('Duplicate plugin ID: '.$definition->id);
            }
            $registered[$definition->id] = $provider;
            $definitions[$definition->id] = $definition;
        }
        uasort($definitions, static fn (PluginDefinition $a, PluginDefinition $b): int => strnatcasecmp($a->name, $b->name));
        $this->providers = $registered;
        $this->definitions = $definitions;
    }

    public function all(): array
    {
        return array_map(fn (PluginDefinition $plugin): PluginView => $this->get($plugin->id), array_values($this->definitions));
    }

    public function get(string $id): PluginView
    {
        $definition = $this->definition($id);
        $state = $this->states->find($id);
        $reason = $this->enableProblem($id);

        return new PluginView(
            $id, $definition->name, $definition->version, $definition->description,
            $state?->isEnabled() ?? false, $state?->getVersion() ?? 0,
            1 === $definition->apiVersion ? $this->providers[$id]->normalizeSettings($state?->getSettings() ?? []) : ($state?->getSettings() ?? []),
            $definition->settingsRoute, null === $reason, $reason, $definition->requires, $definition->stylesheets,
        );
    }

    public function isEnabled(string $id): bool
    {
        return isset($this->definitions[$id]) && $this->enabled($id, []);
    }

    public function settings(string $id): array
    {
        if (1 !== $this->definition($id)->apiVersion) {
            throw new UserFacingError('This plugin uses an unsupported plugin API.');
        }

        return $this->providers[$id]->normalizeSettings($this->states->find($id)?->getSettings() ?? []);
    }

    public function configure(string $id, int $version, array $settings): PluginView
    {
        if (1 !== $this->definition($id)->apiVersion) {
            throw new UserFacingError('This plugin uses an unsupported plugin API.');
        }
        $normalized = $this->providers[$id]->normalizeSettings($settings);

        return $this->change($id, $version, function (PluginState $state) use ($id, $normalized): void {
            $provider = $this->providers[$id];
            if ($state->isEnabled() && $provider instanceof PluginActivationCheck
                && null !== ($reason = $provider->enableProblem($normalized))) {
                throw new UserFacingError($reason.' Disable the plugin before removing its required configuration.');
            }
            $state->configure($normalized);
        });
    }

    public function enable(string $id, int $version): PluginView
    {
        return $this->change($id, $version, function (PluginState $state) use ($id): void {
            if (null !== ($reason = $this->enableProblem($id))) {
                throw new UserFacingError($reason);
            }
            $state->setEnabled(true);
        });
    }

    public function disable(string $id, int $version): PluginView
    {
        return $this->change($id, $version, function (PluginState $state) use ($id): void {
            foreach ($this->definitions as $definition) {
                if (in_array($id, $definition->requires, true) && $this->states->find($definition->id)?->isEnabled()) {
                    throw new UserFacingError('Disable '.$definition->name.' first; it depends on this plugin.');
                }
            }
            $state->setEnabled(false);
        });
    }

    private function change(string $id, int $version, callable $change): PluginView
    {
        $this->definition($id);
        $lock = $this->locks->createLock(PluginManager::CHANGE_LOCK);
        if (!$lock->acquire(true)) {
            throw new \RuntimeException('Plugin settings are busy. Try again.');
        }
        try {
            $state = $this->states->find($id);
            if ($version !== ($state?->getVersion() ?? 0)) {
                throw new PluginConflict();
            }
            $state ??= new PluginState($id);
            $change($state);
            $this->states->save($state);

            return $this->get($id);
        } finally {
            $lock->release();
        }
    }

    private function definition(string $id): PluginDefinition
    {
        return $this->definitions[$id] ?? throw new PluginMissing();
    }

    /** @param list<string> $seen */
    private function enabled(string $id, array $seen): bool
    {
        if (in_array($id, $seen, true) || !isset($this->definitions[$id])
            || 1 !== $this->definitions[$id]->apiVersion || !$this->states->find($id)?->isEnabled()) {
            return false;
        }
        foreach ($this->definitions[$id]->requires as $dependency) {
            if (!$this->enabled($dependency, [...$seen, $id])) {
                return false;
            }
        }

        return true;
    }

    private function enableProblem(string $id): ?string
    {
        $definition = $this->definition($id);
        if (1 !== $definition->apiVersion) {
            return 'This plugin requires CMS89 plugin API '.$definition->apiVersion.'. This installation supports API 1.';
        }
        foreach ($definition->requires as $dependency) {
            if (!isset($this->definitions[$dependency])) {
                return 'Install the required plugin '.$dependency.' before enabling this plugin.';
            }
            if (!$this->enabled($dependency, [$id])) {
                return 'Enable '.$this->definitions[$dependency]->name.' before enabling this plugin.';
            }
        }

        $provider = $this->providers[$id];
        if ($provider instanceof PluginActivationCheck) {
            return $provider->enableProblem($provider->normalizeSettings($this->states->find($id)?->getSettings() ?? []));
        }

        return null;
    }
}
