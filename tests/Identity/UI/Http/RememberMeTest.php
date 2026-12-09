<?php

declare(strict_types=1);

namespace App\Tests\Identity\UI\Http;

use App\Tests\Support\TestDatabase;
use App\Tests\Support\TestNetwork;
use Cms89\Cms\Identity\Application\ManageUsers;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\BrowserKit\Cookie;

final class RememberMeTest extends WebTestCase
{
    private KernelBrowser $browser;
    private string $editorId;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->setServerParameter('HTTPS', 'on');
        $this->browser->setServerParameter('REMOTE_ADDR', TestNetwork::address());
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $users = self::getContainer()->get(ManageUsers::class);
        $users->create('admin@example.test', 'test-password-123', 'admin');
        $this->editorId = $users->create('editor@example.test', 'test-password-123', 'editor')->id;
        $users->create('visitor@example.test', 'test-password-123', 'user');
    }

    public function testRememberMeIsOptionalAndOrdinaryLoginEndsWithTheBrowserSession(): void
    {
        $this->browser->request('GET', '/login');
        self::assertSelectorExists('#password[type="password"][autocomplete="current-password"]');
        self::assertSelectorExists('button[type="button"][aria-controls="password"][hidden]');
        self::assertSelectorExists('input[type="checkbox"][name="_remember_me"]');
        self::assertSelectorNotExists('input[name="_remember_me"][checked]');
        $this->browser->submitForm('Sign in', [
            '_username' => 'editor@example.test', '_password' => 'test-password-123',
        ]);
        self::assertResponseRedirects();
        self::assertNull($this->browser->getCookieJar()->get('CMS89REMEMBERME'));
        $this->browser->request('GET', '/account');
        self::assertResponseIsSuccessful();
        $this->reopenBrowser();
        $this->browser->request('GET', '/account');
        self::assertResponseRedirects('https://localhost/login');
    }

    #[DataProvider('accounts')]
    public function testRememberedLoginSurvivesBrowserRestartWithTheSamePermissions(string $account, bool $editor): void
    {
        $cookie = $this->signIn($account);
        self::assertTrue($cookie->isSecure());
        self::assertTrue($cookie->isHttpOnly());
        self::assertSame('lax', $cookie->getSameSite());
        self::assertSame('/', $cookie->getPath());
        self::assertEqualsWithDelta(time() + 30 * 86400, (int) $cookie->getExpiresTime(), 10);
        $this->reopenBrowser($cookie);
        self::assertNull($this->browser->getCookieJar()->get('CMS89SESSID'));
        $this->browser->request('GET', '/account');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('body', $account.'@example.test');
        $this->browser->request('GET', '/admin/pages');
        if ($editor) {
            self::assertResponseIsSuccessful();
        } else {
            // Symfony asks remembered users to sign in fully when access is denied.
            self::assertResponseRedirects('https://localhost/login');
        }
    }

    public static function accounts(): iterable
    {
        yield 'editor' => ['editor', true];
        yield 'visitor' => ['visitor', false];
    }

    public function testLogoutClearsRememberedLoginAndDoesNotSignBackIn(): void
    {
        $this->reopenBrowser($this->signIn());
        $this->browser->request('GET', '/admin/pages');
        self::assertResponseIsSuccessful();
        $this->browser->submitForm('Sign out');
        self::assertResponseRedirects('/');
        self::assertNull($this->browser->getCookieJar()->get('CMS89REMEMBERME'));
        $this->browser->request('GET', '/account');
        self::assertResponseRedirects('https://localhost/login');
        $this->reopenBrowser();
        $this->browser->request('GET', '/account');
        self::assertResponseRedirects('https://localhost/login');
    }

    #[DataProvider('accountChanges')]
    public function testAccountChangesInvalidateRememberedLogin(string $change, bool $keepSession): void
    {
        $cookie = $this->signIn();
        $this->browser->request('GET', '/account');
        self::assertResponseIsSuccessful();
        $users = self::getContainer()->get(ManageUsers::class);
        $editor = $users->get($this->editorId);
        $updated = $users->update(
            $editor->id,
            'email' === $change ? 'renamed@example.test' : $editor->email,
            'role' === $change ? 'admin' : $editor->role,
            !in_array($change, ['deactivate', 'reactivate'], true),
            'password' === $change ? 'replacement-password-123' : null,
            'admin@example.test',
            $editor->version,
            'display name' === $change ? 'New public name' : null,
        );
        if ('reactivate' === $change) {
            $users->update($updated->id, $updated->email, $updated->role, true, null, 'admin@example.test', $updated->version);
        }
        if (!$keepSession) {
            $this->reopenBrowser($cookie);
        }
        $this->browser->request('GET', '/account');
        self::assertResponseRedirects('https://localhost/login');
        self::assertNull($this->browser->getCookieJar()->get('CMS89REMEMBERME'));
        $this->browser->request('GET', '/account');
        self::assertResponseRedirects('https://localhost/login');
    }

    public static function accountChanges(): iterable
    {
        foreach (['password', 'email', 'role', 'deactivate', 'reactivate', 'display name'] as $change) {
            yield $change.' after browser restart' => [$change, false];
        }
        yield 'password with active session' => ['password', true];
    }

    public function testSavingAProfileClearsTheCookieAndInvalidatesThePreviousRememberedLogin(): void
    {
        $cookie = $this->signIn('visitor');
        $this->browser->request('GET', '/account');
        $this->browser->submitForm('Save profile', ['profile[displayName]' => 'New public name']);
        self::assertResponseRedirects('/login', 303);
        self::assertNull($this->browser->getCookieJar()->get('CMS89REMEMBERME'));
        $this->reopenBrowser($cookie);
        $this->browser->request('GET', '/account');
        self::assertResponseRedirects('https://localhost/login');
    }

    #[DataProvider('failedLogins')]
    public function testRejectedLoginNeverIssuesARememberMeCookie(bool $invalidCsrf): void
    {
        $crawler = $this->browser->request('GET', '/login');
        $this->browser->request('POST', '/login', [
            '_username' => 'editor@example.test',
            '_password' => $invalidCsrf ? 'test-password-123' : 'incorrect-password',
            '_csrf_token' => $invalidCsrf ? 'invalid-token' : $crawler->filter('input[name="_csrf_token"]')->attr('value'),
            '_remember_me' => '1',
        ]);
        self::assertResponseRedirects('https://localhost/login');
        self::assertNull($this->browser->getCookieJar()->get('CMS89REMEMBERME'));
        $this->browser->request('GET', '/account');
        self::assertResponseRedirects('https://localhost/login');
    }

    public static function failedLogins(): iterable
    {
        yield 'incorrect password' => [false];
        yield 'invalid CSRF token' => [true];
    }

    public function testAnInvalidRememberMeCookieCannotSignIn(): void
    {
        $cookie = $this->signIn();
        $this->reopenBrowser(new Cookie(
            $cookie->getName(), $cookie->getValue().'tampered', $cookie->getExpiresTime(),
            $cookie->getPath(), $cookie->getDomain(), true, true, false, 'lax',
        ));
        $this->browser->request('GET', '/account');
        self::assertResponseRedirects('https://localhost/login');
        self::assertNull($this->browser->getCookieJar()->get('CMS89REMEMBERME'));
    }

    private function signIn(string $account = 'editor'): Cookie
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', [
            '_username' => $account.'@example.test', '_password' => 'test-password-123',
            '_remember_me' => true,
        ]);
        self::assertResponseRedirects();
        $cookie = $this->browser->getCookieJar()->get('CMS89REMEMBERME');
        self::assertNotNull($cookie);

        return $cookie;
    }

    private function reopenBrowser(?Cookie $rememberMe = null): void
    {
        // Closing a browser removes session cookies and keeps persistent cookies.
        $this->browser->restart();
        if (null !== $rememberMe) {
            $this->browser->getCookieJar()->set($rememberMe);
        }
    }
}
