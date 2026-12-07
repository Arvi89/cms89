<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\UI\Http;

use Cms89\Cms\Plugins\Contracts\AiModerationSubject;
use Cms89\Cms\Plugins\Contracts\AiUsageDefinition;
use Cms89\Cms\Plugins\Contracts\AiUsageProvider;
use Cms89\Cms\Plugins\Contracts\SharedAiConfiguration;
use Cms89\Cms\Plugins\Contracts\SharedAiSettings;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

/** Which plugins call an AI provider, and whether the shared AI configuration can serve them. */
final readonly class AiUsages
{
    public const string READY = 'ready';
    public const string UNAVAILABLE = 'unavailable';
    public const string PAUSED = 'paused';
    public const string KEY_NEEDED = 'key-needed';

    /**
     * @param iterable<AiModerationSubject> $subjects
     * @param iterable<AiUsageProvider>     $providers
     */
    public function __construct(
        #[AutowireIterator('app.ai_moderation_subject')] private iterable $subjects,
        #[AutowireIterator('app.plugin_ai_usage')] private iterable $providers,
        private ?SharedAiSettings $ai = null,
    ) {
    }

    /** @return array<string, AiUsageDefinition> keyed by plugin ID */
    public function definitions(): array
    {
        $definitions = [];
        foreach ($this->subjects as $subject) {
            $definitions[$subject->pluginId()] = new AiUsageDefinition($subject->pluginId(), 'Advice on pending submissions');
        }
        foreach ($this->providers as $provider) {
            $usage = $provider->aiUsage();
            $definitions[$usage->pluginId] = $usage;
        }

        return $definitions;
    }

    public function uses(string $pluginId): bool
    {
        return isset($this->definitions()[$pluginId]);
    }

    public function configuration(): ?SharedAiConfiguration
    {
        return $this->ai?->configuration();
    }

    public function hasKey(string $provider, SharedAiConfiguration $configuration): bool
    {
        return null !== $this->ai && $this->ai->hasKey($provider, $configuration);
    }

    /** @return self::READY|self::UNAVAILABLE|self::PAUSED|self::KEY_NEEDED */
    public function status(): string
    {
        $configuration = $this->configuration();

        return match (true) {
            null === $configuration => self::UNAVAILABLE,
            !$configuration->enabled => self::PAUSED,
            !$this->hasKey($configuration->provider, $configuration) => self::KEY_NEEDED,
            default => self::READY,
        };
    }
}
