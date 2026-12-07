<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Application;

/** Lists the models an API key can use that return structured text. */
interface AccountModels
{
    /**
     * Results are cached for a few minutes; a refresh asks the provider again.
     *
     * @return array{models: list<string>, status: 'ready'|'denied'|'unavailable'}
     */
    public function forKey(string $provider, #[\SensitiveParameter] string $key, bool $refresh = false): array;
}
