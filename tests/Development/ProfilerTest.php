<?php

declare(strict_types=1);

namespace App\Tests\Development;

use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class ProfilerTest extends WebTestCase
{
    public function testHtmlRequestsCanBeProfiledOnDemand(): void
    {
        $browser = static::createClient();
        $browser->enableProfiler();
        $browser->request('GET', '/login');

        self::assertResponseIsSuccessful();
        $token = $browser->getResponse()->headers->get('X-Debug-Token');
        self::assertNotEmpty($token);
        $profile = $browser->getProfile();
        self::assertNotNull($profile);
        self::assertSame($token, $profile->getToken());
        self::assertSame('/login', $profile->getCollector('request')->getPathInfo());
    }
}
