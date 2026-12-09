<?php

declare(strict_types=1);

namespace Cms89\Cms\Forms\Contracts;

use Symfony\Component\HttpFoundation\IpUtils;
use Symfony\Component\HttpFoundation\Request;

/**
 * The network a visitor sends from, to key per-visitor rate limits: an IPv4 address, or an IPv6 /64.
 *
 * One IPv6 host usually holds a whole /64 and can send every request from a new address in it,
 * so a limit keyed by the full address would give it a fresh quota each time.
 */
final class ClientNetwork
{
    /** The key for a request without a usable client address. All such requests share it. */
    public const string UNKNOWN = 'unknown';

    private function __construct()
    {
    }

    /** The network of the request's client, as Symfony reports it behind trusted proxies. */
    public static function of(Request $request): string
    {
        return self::ofAddress($request->getClientIp());
    }

    /** An IPv4 address stays whole; an IPv6 address becomes its /64, such as `2001:db8:1:2::`. */
    public static function ofAddress(?string $address): string
    {
        if (null === $address || false === filter_var($address, \FILTER_VALIDATE_IP)) {
            return self::UNKNOWN;
        }

        return IpUtils::anonymize($address, 0, 8);
    }
}
