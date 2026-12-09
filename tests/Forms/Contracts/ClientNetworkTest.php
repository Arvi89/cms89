<?php

declare(strict_types=1);

namespace App\Tests\Forms\Contracts;

use Cms89\Cms\Forms\Contracts\ClientNetwork;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\RateLimiter\RateLimiterFactory;
use Symfony\Component\RateLimiter\Storage\InMemoryStorage;

final class ClientNetworkTest extends TestCase
{
    public function testAnIpv4AddressIsItsOwnNetwork(): void
    {
        self::assertSame('203.0.113.7', ClientNetwork::ofAddress('203.0.113.7'));
        self::assertSame('203.0.113.8', ClientNetwork::ofAddress('203.0.113.8'));
        self::assertSame('::ffff:203.0.113.7', ClientNetwork::ofAddress('::ffff:203.0.113.7'));
    }

    public function testEveryAddressInAnIpv6Slash64IsOneNetwork(): void
    {
        self::assertSame('2001:db8:1:2::', ClientNetwork::ofAddress('2001:db8:1:2::1'));
        self::assertSame('2001:db8:1:2::', ClientNetwork::ofAddress('2001:db8:1:2:ffff:ffff:ffff:ffff'));
        self::assertSame('2001:db8:1:2::', ClientNetwork::ofAddress('2001:0DB8:0001:0002:abcd:0000:0000:0042'));
        self::assertSame('2001:db8:1:3::', ClientNetwork::ofAddress('2001:db8:1:3::1'));
        self::assertSame('2001:db8:1:2::', ClientNetwork::of(Request::create('/', server: ['REMOTE_ADDR' => '2001:db8:1:2:5:6:7:8'])));
    }

    #[DataProvider('unusableAddresses')]
    public function testARequestWithoutAUsableAddressIsUnknown(?string $address): void
    {
        self::assertSame(ClientNetwork::UNKNOWN, ClientNetwork::ofAddress($address));
    }

    public static function unusableAddresses(): iterable
    {
        yield 'none' => [null];
        yield 'empty' => [''];
        yield 'a socket' => ['unix:'];
        yield 'a host name' => ['example.test'];
        yield 'with a port' => ['203.0.113.7:8080'];
    }

    public function testRequestsWithoutAClientAddressShareOneNetwork(): void
    {
        $request = Request::create('/');
        $request->server->remove('REMOTE_ADDR');

        self::assertSame(ClientNetwork::UNKNOWN, ClientNetwork::of($request));
    }

    public function testAddressesInOneSlash64ShareAQuotaAndAnotherSlash64HasItsOwn(): void
    {
        $limiter = new RateLimiterFactory(['id' => 'network-test', 'policy' => 'fixed_window', 'limit' => 3, 'interval' => '1 hour'], new InMemoryStorage());
        $consume = static fn (string $address): bool => $limiter->create(ClientNetwork::of(Request::create('/', server: ['REMOTE_ADDR' => $address])))->consume()->isAccepted();

        // A host rotating through its /64 is still one visitor.
        self::assertTrue($consume('2001:db8:1:2::1'));
        self::assertTrue($consume('2001:db8:1:2::2'));
        self::assertTrue($consume('2001:db8:1:2:aaaa:bbbb:cccc:dddd'));
        self::assertFalse($consume('2001:db8:1:2::4'));
        // The neighbouring /64 and an IPv4 visitor keep their own quotas.
        self::assertTrue($consume('2001:db8:1:3::1'));
        self::assertTrue($consume('203.0.113.7'));
        self::assertTrue($consume('203.0.113.8'));
    }
}
