<?php

declare(strict_types=1);

namespace App\Mcp\Application;

use App\Identity\Contracts\CurrentIdentity;
use App\Mcp\Domain\Connection;
use App\Mcp\Domain\McpStore;
use App\Shared\Error\UserFacingError;
use Symfony\Component\Clock\ClockInterface;

final readonly class ToolAccess
{
    public function __construct(
        private McpStore $store,
        private Connections $connections,
        private ConnectionContext $context,
        private CurrentIdentity $identity,
        private ClockInterface $clock,
    ) {
    }

    public function require(string $scope): Connection
    {
        // Each call starts from fresh database state, including a long-running STDIO process.
        $this->store->reset();
        $id = $this->context->id();
        $connection = $this->connections->valid(null === $id ? null : $this->store->byId($id));
        if ($this->identity->id() !== $connection->ownerId || !in_array($scope, $connection->scopes, true)) {
            throw new UserFacingError('This AI connection does not have '.$scope.' access.');
        }
        $connection->lastUsedAt = $this->clock->now();
        $this->store->save($connection);

        return $connection;
    }
}
