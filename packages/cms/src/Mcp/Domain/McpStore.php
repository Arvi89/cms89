<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Domain;

interface McpStore
{
    public function reset(): void;

    public function byId(string $id): ?Connection;

    public function byTokenHash(string $hash): ?Connection;

    public function byRefreshHash(string $hash): ?Connection;

    /** @return list<Connection> */
    public function owned(string $ownerId): array;

    public function save(Connection $connection): void;

    /**
     * Saves renewed tokens only if the refresh token was still $previousRefreshHash,
     * so two refreshes racing with one token cannot both succeed.
     */
    public function saveRenewal(Connection $connection, string $previousRefreshHash): bool;

    public function client(string $id): ?Client;

    public function saveClient(Client $client): void;

    /** Removes apps that registered before $before but never got anyone to sign in. */
    public function forgetUnusedClients(\DateTimeImmutable $before): void;

    public function code(string $hash): ?AuthorizationCode;

    public function saveCode(AuthorizationCode $code): void;

    public function forgetCodes(\DateTimeImmutable $before): void;

    public function action(string $connectionId, string $requestId): ?Action;

    public function record(Action $action): void;

    /** @return list<Action> */
    public function recent(string $ownerId): array;

    public function transaction(callable $action): mixed;
}
