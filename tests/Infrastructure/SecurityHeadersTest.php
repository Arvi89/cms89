<?php

declare(strict_types=1);

namespace App\Tests\Infrastructure;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Shared\Http\SecurityHeaders;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Event\ResponseEvent;
use Symfony\Component\HttpKernel\HttpKernelInterface;

final class SecurityHeadersTest extends WebTestCase
{
    public function testPagesAndRedirectsCannotBeFramedByOtherSites(): void
    {
        $browser = static::createClient();
        TestDatabase::reset(static::getContainer()->get(EntityManagerInterface::class));

        foreach (['/login', '/admin'] as $path) {
            $browser->request('GET', $path);
            $headers = $browser->getResponse()->headers;
            self::assertSame('SAMEORIGIN', $headers->get('X-Frame-Options'), $path);
            self::assertSame("frame-ancestors 'self'", $headers->get('Content-Security-Policy'), $path);
            self::assertSame('nosniff', $headers->get('X-Content-Type-Options'), $path);
            self::assertSame('strict-origin-when-cross-origin', $headers->get('Referrer-Policy'), $path);
        }
    }

    /** @return iterable<string, array{array<string, string>, array<string, string>}> */
    public static function controllerHeaders(): iterable
    {
        yield 'sandboxed file policy gains framing rule' => [
            ['Content-Security-Policy' => "sandbox; default-src 'none'"],
            ['Content-Security-Policy' => "sandbox; default-src 'none'; frame-ancestors 'self'"],
        ];
        yield 'trailing separator is not doubled' => [
            ['Content-Security-Policy' => "script-src 'none';"],
            ['Content-Security-Policy' => "script-src 'none'; frame-ancestors 'self'"],
        ];
        yield 'policy that decides framing is kept' => [
            ['Content-Security-Policy' => "script-src 'none'; frame-ancestors 'none'"],
            ['Content-Security-Policy' => "script-src 'none'; frame-ancestors 'none'"],
        ];
        yield 'explicit headers are kept' => [
            ['Referrer-Policy' => 'no-referrer', 'X-Frame-Options' => 'DENY'],
            ['Referrer-Policy' => 'no-referrer', 'X-Frame-Options' => 'DENY', 'Content-Security-Policy' => "frame-ancestors 'self'"],
        ];
    }

    /**
     * @param array<string, string> $given
     * @param array<string, string> $expected
     */
    #[DataProvider('controllerHeaders')]
    public function testControllerChoicesArePreserved(array $given, array $expected): void
    {
        $response = new Response(headers: $given);
        $kernel = $this->createStub(HttpKernelInterface::class);
        (new SecurityHeaders())(new ResponseEvent($kernel, new Request(), HttpKernelInterface::MAIN_REQUEST, $response));

        foreach ($expected as $name => $value) {
            self::assertSame($value, $response->headers->get($name), $name);
        }
    }

    public function testSubRequestsAreLeftToTheMainResponse(): void
    {
        $response = new Response();
        $kernel = $this->createStub(HttpKernelInterface::class);
        (new SecurityHeaders())(new ResponseEvent($kernel, new Request(), HttpKernelInterface::SUB_REQUEST, $response));

        self::assertFalse($response->headers->has('X-Frame-Options'));
        self::assertFalse($response->headers->has('Content-Security-Policy'));
    }
}
