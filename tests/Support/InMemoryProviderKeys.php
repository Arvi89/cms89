<?php

declare(strict_types=1);

namespace App\Tests\Support;

use Cms89\Cms\Ai\Application\ProviderKeys;

/** Keys kept in memory, with switches for the storage failures tests need. */
final class InMemoryProviderKeys implements ProviderKeys
{
    /** @var array<string, string> */
    public array $keys = [];
    public bool $unreadable = false;
    /** Runs once, right after the next key is written. */
    public ?\Closure $afterWrite = null;

    public function get(string $provider): ?string
    {
        if ($this->unreadable && isset($this->keys[$provider])) {
            throw new \RuntimeException('The stored provider key could not be read.');
        }

        return $this->keys[$provider] ?? null;
    }

    public function set(string $provider, #[\SensitiveParameter] string $key): void
    {
        $this->keys[$provider] = $key;
        $callback = $this->afterWrite;
        $this->afterWrite = null;
        $callback?->__invoke();
    }

    public function remove(string $provider): void
    {
        unset($this->keys[$provider]);
    }

    public function has(string $provider): bool
    {
        return isset($this->keys[$provider]);
    }
}
