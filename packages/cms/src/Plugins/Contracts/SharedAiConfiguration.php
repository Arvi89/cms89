<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

final readonly class SharedAiConfiguration
{
    /** @param list<string> $supersededKeys */
    public function __construct(
        public int $version,
        public bool $enabled,
        public string $provider,
        public string $model,
        public array $supersededKeys,
        public bool $automaticCommentsReady,
        private int $sharedRevision,
        private int $keyRevision,
    ) {
    }

    /** Changes only with the common provider configuration, never with a plugin's own policy. */
    public function revision(): string
    {
        return hash('sha256', json_encode([
            $this->enabled, $this->provider, $this->model, $this->automaticCommentsReady, $this->sharedRevision, $this->keyRevision, $this->supersededKeys,
        ], JSON_THROW_ON_ERROR));
    }
}
