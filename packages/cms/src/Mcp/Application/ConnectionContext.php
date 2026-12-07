<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Application;

/** Transport adapters bind an authenticated connection; tools never choose their identity. */
final class ConnectionContext
{
    private ?string $id = null;

    public function bind(string $id): void
    {
        $this->id = $id;
    }

    public function id(): ?string
    {
        return $this->id;
    }

    public function clear(): void
    {
        $this->id = null;
    }
}
