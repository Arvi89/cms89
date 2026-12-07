<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

interface AiModerationAdvisor
{
    /**
     * @return array<string, array{models: list<string>, status: 'ready'|'missing'|'denied'|'unavailable'}>
     */
    public function models(?string $refreshProvider = null): array;

    /** Check local credential storage without contacting the provider. */
    public function hasCredentials(string $provider): bool;

    public function assess(
        SharedAiConfiguration $configuration,
        AiModerationSubmission $submission,
    ): AiModerationAdvice;
}
