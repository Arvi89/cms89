<?php

declare(strict_types=1);

namespace App\Tests\Identity\UI\Http;

use App\Tests\Support\TestDatabase;
use App\Tests\Support\TestNetwork;
use Cms89\Cms\Identity\Application\CreateAdministrator;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class LoginThrottlingTest extends WebTestCase
{
    private KernelBrowser $browser;
    private string $email;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->setServerParameter('REMOTE_ADDR', TestNetwork::address());
        $em = self::getContainer()->get(EntityManagerInterface::class);
        TestDatabase::reset($em);
        $this->email = 'throttle-'.bin2hex(random_bytes(8)).'@example.test';
        (self::getContainer()->get(CreateAdministrator::class))($this->email, 'test-password-123');
    }

    public function testRepeatedFailuresBlockEvenCorrectCredentials(): void
    {
        for ($attempt = 0; $attempt < 5; ++$attempt) {
            $this->signIn('wrong-password');
            self::assertResponseRedirects('http://localhost/login');
        }

        $this->signIn('test-password-123');
        self::assertResponseRedirects('http://localhost/login');
        $this->browser->followRedirect();
        self::assertSelectorTextContains('[role="alert"]', 'Too many sign-in attempts');
        $this->browser->request('GET', '/admin/pages');
        self::assertResponseRedirects('http://localhost/login');
    }

    public function testFailuresFromAnywhereInOneIpv6Slash64ShareTheBudget(): void
    {
        $network = TestNetwork::prefix();
        for ($attempt = 1; $attempt <= 5; ++$attempt) {
            // A new source address for every guess, all in one /64.
            $this->browser->setServerParameter('REMOTE_ADDR', $network.$attempt);
            $this->signIn('wrong-password');
            self::assertResponseRedirects('http://localhost/login');
        }

        $this->browser->setServerParameter('REMOTE_ADDR', $network.'abcd:ef01:2345');
        $this->signIn('test-password-123');
        self::assertResponseRedirects('http://localhost/login');
        $this->browser->followRedirect();
        self::assertSelectorTextContains('[role="alert"]', 'Too many sign-in attempts');

        $this->browser->restart();
        $this->browser->setServerParameter('REMOTE_ADDR', TestNetwork::address());
        $this->signIn('test-password-123');
        self::assertResponseRedirects('/admin');
    }

    public function testSuccessfulLoginResetsTheUsernameFailureBudget(): void
    {
        for ($cycle = 0; $cycle < 2; ++$cycle) {
            for ($attempt = 0; $attempt < 4; ++$attempt) {
                $this->signIn('wrong-password');
                self::assertResponseRedirects('http://localhost/login');
            }
            $this->signIn('test-password-123');
            self::assertResponseRedirects('/admin');
            $this->browser->restart();
        }
    }

    private function signIn(string $password): void
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', [
            '_username' => $this->email,
            '_password' => $password,
        ]);
    }
}
