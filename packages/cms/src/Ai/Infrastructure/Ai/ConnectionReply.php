<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Infrastructure\Ai;

/** The structured answer a connection test asks for. */
final class ConnectionReply
{
    public function __construct(public bool $connected = false)
    {
    }
}
