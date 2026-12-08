<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Application;

use Cms89\Cms\Ai\Contracts\AiConfiguration;
use Cms89\Cms\Ai\Contracts\AiSettingsChanged;
use Cms89\Cms\Ai\Domain\ProviderSettings;
use Cms89\Cms\Ai\Domain\ProviderSettingsRepository;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\Lock\LockFactory;

/** What an administrator changes in AI settings. Every change names the revision it was made from. */
final readonly class ConfigureAi
{
    /** Held while settings or keys change; key readers take it shared. */
    public const string LOCK = 'cms89.ai-settings';

    public function __construct(
        private ProviderSettingsRepository $settings,
        private ProviderKeys $keys,
        private CurrentAiSettings $current,
        private AccountModels $models,
        private ConnectionTest $connection,
        private LockFactory $locks,
    ) {
    }

    public function choose(string $revision, string $provider, string $model, bool $enabled): void
    {
        $saved = $this->current->configuration();
        if ($provider !== $saved->provider || $model !== $saved->model) {
            // Checked before taking the lock: listing models can wait on the provider.
            $account = $this->models($provider);
            if (!in_array($model, $account['models'], true)) {
                throw new UserFacingError(match ($account['status']) {
                    'missing' => 'Save an API key for this provider before choosing its model.', 'denied' => 'This API key could not list models. Check its permissions or save a replacement key.', 'unavailable' => 'The model list could not be loaded. Try again in a moment.', default => 'Choose a model available to the saved API key.',
                });
            }
        }
        $this->change($revision, static function (ProviderSettings $settings) use ($provider, $model, $enabled): void {
            $settings->choose($provider, $model, $enabled);
        });
    }

    public function saveKey(string $revision, string $provider, #[\SensitiveParameter] string $key): void
    {
        $this->changeKey($revision, $provider, trim($key));
    }

    public function removeKey(string $revision, string $provider): void
    {
        $this->changeKey($revision, $provider, null);
    }

    /**
     * The models the saved key for a provider can use.
     *
     * @return array{models: list<string>, status: 'ready'|'missing'|'denied'|'unavailable'}
     */
    public function models(string $provider, bool $refresh = false): array
    {
        if (!isset(AiConfiguration::PROVIDERS[$provider])) {
            return ['models' => [], 'status' => 'missing'];
        }
        try {
            $key = $this->keys->get($provider);
        } catch (\RuntimeException) {
            return ['models' => [], 'status' => 'unavailable'];
        }

        return null === $key ? ['models' => [], 'status' => 'missing'] : $this->models->forKey($provider, $key, $refresh);
    }

    /** Sends a sample request with the saved provider, model and key. It may be billed. */
    public function test(string $revision): void
    {
        $configuration = $this->current->configuration();
        if ($configuration->revision() !== $revision) {
            throw new AiSettingsChanged();
        }
        if (!$configuration->ready()) {
            throw new UserFacingError('Turn AI on, choose a model and save its API key before testing.');
        }
        try {
            $key = $this->current->key($configuration) ?? throw new \RuntimeException('The key was removed.');
            $this->connection->run($configuration->provider, $configuration->model, $key);
        } catch (AiSettingsChanged $changed) {
            throw $changed;
        } catch (\RuntimeException) {
            throw new UserFacingError('The connection test failed. Check the saved API key, model and provider availability, then try again.');
        }
    }

    private function changeKey(string $revision, string $provider, #[\SensitiveParameter] ?string $key): void
    {
        if (!isset(AiConfiguration::PROVIDERS[$provider])) {
            throw new UserFacingError('Choose OpenAI, Anthropic or Mistral.');
        }
        if ('' === $key) {
            throw new UserFacingError('Enter a new API key or choose to remove the saved key.');
        }
        $this->locked(function () use ($revision, $provider, $key): void {
            $settings = $this->current($revision);
            try {
                $previous = $this->keys->get($provider);
            } catch (\RuntimeException) {
                throw new UserFacingError('The saved API key could not be read. Check the server secret storage before changing this key.');
            }
            if (null === $key && null === $previous) {
                // cms.js offers Remove only for a saved key; without JavaScript, the button shows for every provider.
                throw new UserFacingError('No API key is saved for this provider.');
            }
            try {
                null === $key ? $this->keys->remove($provider) : $this->keys->set($provider, $key);
                $settings->keysChanged();
                $this->settings->save($settings);
            } catch (\Throwable $error) {
                // The key and the settings change together, or not at all.
                try {
                    null === $previous ? $this->keys->remove($provider) : $this->keys->set($provider, $previous);
                } catch (\Throwable) {
                    throw new UserFacingError('The settings could not be saved and the API key could not be restored. Check the server secret storage and save the key again.');
                }
                if ($error instanceof UserFacingError || $error instanceof AiSettingsChanged) {
                    throw $error;
                }
                throw new UserFacingError('The API key could not be saved. Check the server secret storage and try again.');
            }
        });
    }

    /** @param callable(ProviderSettings): void $change */
    private function change(string $revision, callable $change): void
    {
        $this->locked(function () use ($revision, $change): void {
            $settings = $this->current($revision);
            $change($settings);
            $this->settings->save($settings);
        });
    }

    private function current(string $revision): ProviderSettings
    {
        if ($this->current->configuration()->revision() !== $revision) {
            throw new AiSettingsChanged();
        }

        return $this->settings->get() ?? new ProviderSettings();
    }

    /** @param callable(): void $work */
    private function locked(callable $work): void
    {
        $lock = $this->locks->createLock(self::LOCK);
        if (!$lock->acquire()) {
            throw new UserFacingError('Another AI settings change is in progress. Try again in a moment.');
        }
        try {
            $work();
        } finally {
            $lock->release();
        }
    }
}
