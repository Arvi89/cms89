<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Application;

/** One API key per provider, kept in server-side secret storage, never in the database. */
interface ProviderKeys
{
    public function get(string $provider): ?string;

    public function set(string $provider, #[\SensitiveParameter] string $key): void;

    public function remove(string $provider): void;

    public function has(string $provider): bool;
}
