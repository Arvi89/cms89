<?php

declare(strict_types=1);

namespace App\Plugins\Contracts;

interface AiAccountModels
{
    /**
     * A refresh bypasses the cache for the selected provider only.
     *
     * @param callable(string): ?string $readKey
     *
     * @return array<string, array{models: list<string>, status: 'ready'|'missing'|'denied'|'unavailable'}>
     */
    public function forSavedKeys(callable $readKey, ?string $refreshProvider = null): array;
}
