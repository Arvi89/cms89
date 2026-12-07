<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Application;

use Cms89\Cms\Mcp\Domain\Action;
use Cms89\Cms\Mcp\Domain\McpStore;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\Clock\ClockInterface;
use Symfony\Component\Lock\LockFactory;

final readonly class ToolRunner
{
    public function __construct(
        private ToolAccess $access,
        private McpStore $store,
        private ClockInterface $clock,
        private LockFactory $locks,
    ) {
    }

    public function read(callable $read): array
    {
        $this->access->require('read');

        return $read();
    }

    public function write(string $scope, string $tool, string $requestId, array $input, callable $write): array
    {
        $connection = $this->access->require($scope);
        if (!preg_match('/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,79}$/D', $requestId)) {
            throw new UserFacingError('Use a unique requestId of up to eighty letters, digits, dots, colons, underscores or dashes. Reuse it only to retry the same call.');
        }
        $hash = hash('sha256', json_encode([$tool, $this->canonical($input)], JSON_THROW_ON_ERROR));
        $lock = $this->locks->createLock('mcp.'.$connection->id.'.'.$requestId, 300);
        if (!$lock->acquire()) {
            throw new UserFacingError('This request is already running. Retry with the same requestId.');
        }
        try {
            return $this->store->transaction(function () use ($connection, $tool, $requestId, $hash, $write): array {
                if ($receipt = $this->store->action($connection->id, $requestId)) {
                    if (!hash_equals($receipt->inputHash, $hash)) {
                        throw new UserFacingError('This requestId was already used with different arguments.');
                    }

                    return $receipt->result;
                }
                $result = $write();
                $this->store->record(new Action($connection, $requestId, $hash, $tool, $result, $this->clock->now()));

                return $result;
            });
        } finally {
            $lock->release();
        }
    }

    private function canonical(array $value): array
    {
        if (!array_is_list($value)) {
            ksort($value);
        }
        foreach ($value as $key => $item) {
            if (is_array($item)) {
                $value[$key] = $this->canonical($item);
            }
        }

        return $value;
    }
}
