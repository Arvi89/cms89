<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Domain;

interface McpStore
{
    public function reset(): void;

    public function byId(string $id): ?Connection;

    public function byTokenHash(string $hash): ?Connection;

    /** @return list<Connection> */
    public function owned(string $ownerId): array;

    public function save(Connection $connection): void;

    public function action(string $connectionId, string $requestId): ?Action;

    public function record(Action $action): void;

    /** @return list<Action> */
    public function recent(string $ownerId): array;

    public function transaction(callable $action): mixed;
}
