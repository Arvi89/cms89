<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Application;

use Symfony\Contracts\Service\ResetInterface;

/**
 * Transport adapters bind an authenticated connection; tools never choose their identity.
 * Over HTTP the binding lasts one request, including in long-running workers.
 */
final class ConnectionContext implements ResetInterface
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

    public function reset(): void
    {
        $this->clear();
    }
}
