<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Application;

use Cms89\Cms\Ai\Contracts\AiConfiguration;
use Cms89\Cms\Ai\Contracts\AiSettings;
use Cms89\Cms\Ai\Contracts\AiSettingsChanged;
use Cms89\Cms\Ai\Domain\ProviderSettingsRepository;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\Lock\LockFactory;

#[AsAlias(AiSettings::class)]
final readonly class CurrentAiSettings implements AiSettings
{
    public function __construct(
        private ProviderSettingsRepository $settings,
        private ProviderKeys $keys,
        private LockFactory $locks,
    ) {
    }

    public function configuration(): AiConfiguration
    {
        $saved = $this->settings->get();
        $provider = $saved?->getProvider() ?? '';

        return new AiConfiguration(
            $saved?->isEnabled() ?? false,
            $provider,
            $saved?->getModel() ?? '',
            '' !== $provider && $this->hasKey($provider),
            $saved?->getVersion() ?? 0,
        );
    }

    public function key(AiConfiguration $configuration): ?string
    {
        if ('' === $configuration->provider) {
            return null;
        }
        // Never wait: the caller may hold a transaction that a settings change needs.
        $lock = $this->locks->createLock(ConfigureAi::LOCK);
        if (!$lock->acquireRead()) {
            throw new AiSettingsChanged();
        }
        try {
            if ($this->configuration()->revision() !== $configuration->revision()) {
                throw new AiSettingsChanged();
            }

            return $this->keys->get($configuration->provider);
        } finally {
            $lock->release();
        }
    }

    /** Unreadable secret storage counts as no key: AI features then stay off instead of failing. */
    public function hasKey(string $provider): bool
    {
        try {
            return $this->keys->has($provider);
        } catch (\Throwable) {
            return false;
        }
    }
}
