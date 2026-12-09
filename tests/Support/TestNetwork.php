<?php

declare(strict_types=1);

namespace App\Tests\Support;

/**
 * Client addresses for HTTP tests. Per-visitor limits count an IPv6 /64 as one visitor, and their
 * state outlives a test, so each test sends from a /64 of its own to start with fresh quotas.
 */
final class TestNetwork
{
    private function __construct()
    {
    }

    /** A random documentation /64, such as `2001:db8:1a2b:3c4d::`: append a host part for an address in it. */
    public static function prefix(): string
    {
        return '2001:db8:'.bin2hex(random_bytes(2)).':'.bin2hex(random_bytes(2)).'::';
    }

    /** An address in a /64 of its own. */
    public static function address(): string
    {
        return self::prefix().'1';
    }
}
