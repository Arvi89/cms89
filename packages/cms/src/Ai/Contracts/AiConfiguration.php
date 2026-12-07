<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Contracts;

/** The provider and model chosen in AI settings, read without contacting the provider. */
final readonly class AiConfiguration
{
    /** Provider IDs and their display names. */
    public const array PROVIDERS = ['openai' => 'OpenAI', 'anthropic' => 'Anthropic', 'mistral' => 'Mistral'];

    public function __construct(
        public bool $enabled,
        /** A key of PROVIDERS, or '' before a provider is chosen. */
        public string $provider,
        public string $model,
        /** Whether an API key is saved for this provider. */
        public bool $keySaved,
        private int $version,
    ) {
    }

    /** AI is on, a provider and model are chosen, and its key is saved. */
    public function ready(): bool
    {
        return $this->enabled && '' !== $this->provider && '' !== $this->model && $this->keySaved;
    }

    public function providerName(): string
    {
        return self::PROVIDERS[$this->provider] ?? '';
    }

    /** Changes whenever AI settings or a saved key change. Store it to notice later changes. */
    public function revision(): string
    {
        return hash('sha256', json_encode([$this->version, $this->enabled, $this->provider, $this->model], JSON_THROW_ON_ERROR));
    }
}
