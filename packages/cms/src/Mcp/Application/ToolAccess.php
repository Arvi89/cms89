<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Application;

use Cms89\Cms\Identity\Contracts\CurrentIdentity;
use Cms89\Cms\Mcp\Domain\Connection;
use Cms89\Cms\Mcp\Domain\McpStore;
use Cms89\Cms\Shared\Error\UserFacingError;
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
        if ($this->identity->id() !== $connection->ownerId || !$connection->allows($scope)) {
            throw new UserFacingError('This AI connection does not have '.$scope.' access.');
        }
        $connection->markUsed($this->clock->now());
        $this->store->save($connection);

        return $connection;
    }
}
