<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\UI;

use Cms89\Cms\Mcp\Application\ToolRunner;
use Cms89\Cms\Patterns\Contracts\PatternMissing;
use Cms89\Cms\Shared\Error\UserFacingError;
use Mcp\Exception\ToolCallException;

/** Translate expected CMS failures at the protocol boundary so clients can correct their requests. */
final readonly class ToolCalls
{
    public function __construct(private ToolRunner $runner)
    {
    }

    public function read(callable $read): array
    {
        try {
            return $this->runner->read($read);
        } catch (UserFacingError $error) {
            throw new ToolCallException($error->getMessage(), previous: $error);
        } catch (PatternMissing $error) {
            throw new ToolCallException('This pattern is no longer available.', previous: $error);
        }
    }

    /** Without a requestId the call still runs once; it just can't be retried safely. */
    public function write(string $scope, string $tool, ?string $requestId, array $input, callable $write): array
    {
        try {
            return $this->runner->write($scope, $tool, null === $requestId || '' === $requestId ? 'auto.'.bin2hex(random_bytes(16)) : $requestId, $input, $write);
        } catch (UserFacingError $error) {
            throw new ToolCallException($error->getMessage(), previous: $error);
        }
    }
}
