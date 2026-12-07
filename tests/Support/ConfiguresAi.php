<?php

declare(strict_types=1);

namespace App\Tests\Support;

use Cms89\Cms\Ai\Application\AccountModels;
use Cms89\Cms\Ai\Application\ProviderKeys;
use Cms89\Cms\Ai\Domain\ProviderSettings;
use Cms89\Cms\Ai\Domain\ProviderSettingsRepository;

/** Replaces key storage and model discovery, and saves AI settings directly. Call after booting the kernel. */
trait ConfiguresAi
{
    private InMemoryProviderKeys $providerKeys;

    private function useAiFixtures(?AccountModels $models = null): void
    {
        $this->providerKeys = new InMemoryProviderKeys();
        static::getContainer()->set(ProviderKeys::class, $this->providerKeys);
        static::getContainer()->set(AccountModels::class, $models ?? new FixtureAccountModels());
    }

    /** Pass a null key to choose the provider without saving its key. */
    private function configureAi(string $provider = 'openai', ?string $model = null, ?string $key = 'test-key-0123456789', bool $enabled = true): void
    {
        if (null !== $key) {
            $this->providerKeys->keys[$provider] = $key;
        }
        $repository = static::getContainer()->get(ProviderSettingsRepository::class);
        $settings = $repository->get() ?? new ProviderSettings();
        $settings->choose($provider, $model ?? FixtureAccountModels::MODELS[$provider], $enabled);
        $settings->keysChanged();
        $repository->save($settings);
    }
}
