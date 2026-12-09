<?php

declare(strict_types=1);

namespace App\Tests\Identity\UI\Http;

use App\Tests\Support\TestNetwork;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Comments\Application\SubmitComment;
use Cms89\Cms\Identity\Application\ManageUsers;
use Cms89\Cms\Identity\Application\RegistrationSettings;
use Cms89\Cms\Identity\Domain\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Tools\SchemaTool;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\Mime\Email;

final class MemberAccountTest extends WebTestCase
{
    private KernelBrowser $browser;
    private string $database;
    private ?string $previousUrl;

    protected function setUp(): void
    {
        $database = tempnam(sys_get_temp_dir(), 'cms89-member-http-');
        if (false === $database) {
            throw new \RuntimeException('Cannot create an isolated test database.');
        }
        $this->database = $database;
        $this->previousUrl = $_SERVER['DATABASE_URL'] ?? null;
        $_SERVER['DATABASE_URL'] = $_ENV['DATABASE_URL'] = 'sqlite:///'.$database;
        $this->browser = self::createClient();
        $this->browser->setServerParameter('REMOTE_ADDR', TestNetwork::address());
        $em = self::getContainer()->get(EntityManagerInterface::class);
        self::assertSame($database, $em->getConnection()->getParams()['path']);
        (new SchemaTool($em))->createSchema($em->getMetadataFactory()->getAllMetadata());
        self::getContainer()->get(ManageUsers::class)->create('admin@example.test', 'admin-password-123', 'admin', 'Administrator');
        self::getContainer()->get(ManageUsers::class)->create('editor@example.test', 'editor-password-123', 'editor', 'Editor');
        self::getContainer()->get(ManageUsers::class)->create('reader@example.test', 'reader-password-123', 'user', 'Existing reader', 'existing-reader');
    }

    protected function tearDown(): void
    {
        self::ensureKernelShutdown();
        if (isset($this->database)) {
            unlink($this->database);
            if (null === $this->previousUrl) {
                unset($_SERVER['DATABASE_URL'], $_ENV['DATABASE_URL']);
            } else {
                $_SERVER['DATABASE_URL'] = $_ENV['DATABASE_URL'] = $this->previousUrl;
            }
        }
        parent::tearDown();
    }

    public function testRegistrationIsClosedUntilAnAdministratorEnablesIt(): void
    {
        $this->browser->request('GET', '/register');
        self::assertResponseStatusCodeSame(403);
        $this->signIn('editor');
        $this->browser->request('GET', '/admin/settings/accounts');
        self::assertResponseStatusCodeSame(403);
        $this->browser->restart();
        $this->signIn('admin');
        $this->browser->request('GET', '/admin/settings/accounts');
        self::assertSelectorTextContains('body', 'Email delivery is disabled');
        $this->browser->submitForm('Save registration settings', ['account_settings[registrationEnabled]' => true]);
        self::assertResponseRedirects();
        $this->browser->restart();
        $this->browser->request('GET', '/register');
        self::assertResponseIsSuccessful();
        self::assertSelectorNotExists('select[name*="role"]');
    }

    public function testRegistrationVerificationAndSafeReturnToCommentPage(): void
    {
        $this->enableRegistration();
        $this->browser->request('GET', '/register?_target_path=%2Fblog%2Fstory%23comments');
        $this->browser->submitForm('Create account', [
            'registration[username]' => 'new-reader',
            'registration[displayName]' => 'New reader',
            'registration[email]' => 'new@example.test',
            'registration[plainPassword][first]' => 'new-reader-password-123',
            'registration[plainPassword][second]' => 'new-reader-password-123',
        ]);
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('h1', 'Check your email');
        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertInstanceOf(Email::class, $email);
        self::assertEmailAddressContains($email, 'to', 'new@example.test');
        $body = $email->getTextBody();
        self::assertStringNotContainsString('http://localhost/', $body);
        preg_match('~https?://[^\s]+/verify-email\?[^\s]+~', $body, $matches);
        self::assertNotEmpty($matches);
        $verificationPath = parse_url($matches[0], PHP_URL_PATH).'?'.parse_url($matches[0], PHP_URL_QUERY);
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'new@example.test', '_password' => 'new-reader-password-123']);
        self::assertResponseRedirects('/login');
        $this->browser->request('GET', $verificationPath);
        self::assertResponseRedirects('/login?_target_path=/blog/story%23comments');
        $this->browser->followRedirect();
        $this->browser->submitForm('Sign in', ['_username' => 'new@example.test', '_password' => 'new-reader-password-123']);
        self::assertResponseRedirects('/blog/story#comments');
        $this->browser->request('GET', '/account');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('h1', 'New reader');
        $user = self::getContainer()->get(UserRepository::class)->findByEmail('new@example.test');
        self::assertSame('user', $user->getRole());
        self::assertTrue($user->isEmailVerified());
        $this->browser->request('GET', $verificationPath);
        self::assertResponseStatusCodeSame(422);
    }

    public function testPublicRegistrationRejectsCsrfAndClientSuppliedRole(): void
    {
        $this->enableRegistration();
        $crawler = $this->browser->request('GET', '/register');
        $data = [
            'username' => 'new-reader', 'displayName' => 'New reader', 'email' => 'new@example.test',
            'plainPassword' => ['first' => 'new-reader-password-123', 'second' => 'new-reader-password-123'],
        ];
        $this->browser->request('POST', '/register', ['registration' => $data]);
        self::assertResponseStatusCodeSame(422);
        $data['_token'] = $crawler->filter('input[name="registration[_token]"]')->attr('value');
        $data['role'] = 'admin';
        $this->browser->request('POST', '/register', ['registration' => $data]);
        self::assertResponseStatusCodeSame(422);
        self::assertNull(self::getContainer()->get(UserRepository::class)->findByEmail('new@example.test'));
        self::assertEmailCount(0);
    }

    public function testPasswordResetResponsesDoNotRevealAccountsAndLinkIsSingleUse(): void
    {
        $this->browser->request('GET', '/forgot-password');
        $this->browser->submitForm('Send reset link', ['account_email[email]' => 'missing@example.test']);
        self::assertResponseIsSuccessful();
        $unknownResponse = $this->browser->getResponse()->getContent();
        self::assertEmailCount(0);
        $this->browser->request('GET', '/forgot-password');
        $this->browser->submitForm('Send reset link', ['account_email[email]' => 'reader@example.test']);
        self::assertResponseIsSuccessful();
        self::assertSame($unknownResponse, $this->browser->getResponse()->getContent());
        self::assertEmailCount(1);
        $email = self::getMailerMessage();
        self::assertInstanceOf(Email::class, $email);
        preg_match('~https?://[^\s]+/reset-password\?[^\s]+~', $email->getTextBody(), $matches);
        self::assertNotEmpty($matches);
        $path = parse_url($matches[0], PHP_URL_PATH).'?'.parse_url($matches[0], PHP_URL_QUERY);
        $this->browser->request('GET', $path);
        $this->browser->submitForm('Reset password', [
            'reset_password[plainPassword][first]' => 'updated-password-123',
            'reset_password[plainPassword][second]' => 'updated-password-123',
        ]);
        self::assertResponseRedirects('/login');
        $this->browser->request('GET', $path);
        $this->browser->submitForm('Reset password', [
            'reset_password[plainPassword][first]' => 'different-password-123',
            'reset_password[plainPassword][second]' => 'different-password-123',
        ]);
        self::assertResponseStatusCodeSame(422);
        $this->signIn('reader', 'updated-password-123');
        self::assertResponseRedirects('/');
    }

    public function testProfileRequiresCurrentPasswordAndSignsOutAfterSaving(): void
    {
        $this->signIn('reader');
        $this->browser->request('GET', '/account');
        self::assertSelectorTextContains('body', 'reader@example.test');
        self::assertSelectorNotExists('input[type="email"]');
        $this->browser->submitForm('Save profile', [
            'profile[displayName]' => 'New name', 'profile[currentPassword]' => 'wrong-password',
            'profile[plainPassword][first]' => 'updated-password-123', 'profile[plainPassword][second]' => 'updated-password-123',
        ]);
        self::assertResponseStatusCodeSame(422);
        self::assertSelectorTextContains('body', 'The current password is incorrect');
        $this->browser->submitForm('Save profile', [
            'profile[displayName]' => 'New name', 'profile[currentPassword]' => 'reader-password-123',
            'profile[plainPassword][first]' => 'updated-password-123', 'profile[plainPassword][second]' => 'updated-password-123',
        ]);
        self::assertResponseRedirects('/login', 303);
        $this->browser->request('GET', '/account');
        self::assertResponseRedirects('http://localhost/login');
        $this->signIn('reader', 'updated-password-123');
        $this->browser->request('GET', '/account');
        self::assertSelectorTextContains('h1', 'New name');
    }

    public function testNameOnlyProfileChangeKeepsPasswordAndLogsOut(): void
    {
        $this->signIn('reader');
        $this->browser->request('GET', '/account');
        $this->browser->submitForm('Save profile', [
            'profile[displayName]' => 'Public pen name',
            'profile[currentPassword]' => '',
            'profile[plainPassword][first]' => '', 'profile[plainPassword][second]' => '',
        ]);
        self::assertResponseRedirects('/login', 303);
        $this->signIn('reader');
        $this->browser->request('GET', '/account');
        self::assertSelectorTextContains('h1', 'Public pen name');
    }

    public function testResetRequestsAreLimitedRegardlessOfWhetherAnAccountExists(): void
    {
        for ($attempt = 0; $attempt < 4; ++$attempt) {
            $this->browser->request('GET', '/forgot-password');
            $this->browser->submitForm('Send reset link', ['account_email[email]' => 'missing@example.test']);
            self::assertResponseStatusCodeSame($attempt < 3 ? 200 : 429);
        }
        self::assertEmailCount(0);
    }

    public function testResetRequestsForOneAddressAreLimitedAcrossAnIpv6Slash64(): void
    {
        $network = TestNetwork::prefix();
        for ($attempt = 1; $attempt <= 4; ++$attempt) {
            // A new source address for every request, all in one /64.
            $this->browser->setServerParameter('REMOTE_ADDR', $network.$attempt);
            $this->browser->request('GET', '/forgot-password');
            $this->browser->submitForm('Send reset link', ['account_email[email]' => 'missing@example.test']);
            self::assertResponseStatusCodeSame($attempt <= 3 ? 200 : 429);
        }
        $this->browser->setServerParameter('REMOTE_ADDR', TestNetwork::address());
        $this->browser->request('GET', '/forgot-password');
        $this->browser->submitForm('Send reset link', ['account_email[email]' => 'missing@example.test']);
        self::assertResponseStatusCodeSame(200);
    }

    public function testCommentHistoryIsPrivatePaginatedAndUsesPublishedPostTitles(): void
    {
        $this->browser->request('GET', '/account/comments');
        self::assertResponseRedirects('http://localhost/login');
        $posts = self::getContainer()->get(PostEditor::class);
        $document = ['version' => 1, 'type' => 'doc', 'content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Story body.']]]]];
        $post = $posts->save(bin2hex(random_bytes(16)), 0, 'Published title', 'history-story', $document);
        $post = $posts->publish($post->id, $post->version);
        $reader = self::getContainer()->get(UserRepository::class)->findByEmail('reader@example.test');
        $editor = self::getContainer()->get(UserRepository::class)->findByEmail('editor@example.test');
        $submit = self::getContainer()->get(SubmitComment::class);
        for ($i = 0; $i < 21; ++$i) {
            $submit($post->id, $reader->getId(), 'Reader', 'My own comment '.$i);
        }
        $submit($post->id, $editor->getId(), 'Other person', 'Someone else private comment');
        $posts->save($post->id, $post->version, 'Secret working title', 'history-story', $document);
        $this->signIn('reader');
        $this->browser->request('GET', '/account/comments?author='.$editor->getId());
        self::assertResponseIsSuccessful();
        self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('private'));
        self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('no-store'));
        self::assertSelectorCount(20, '.member-comment');
        self::assertSelectorTextContains('body', 'Awaiting moderation');
        self::assertSelectorTextContains('body', 'Published title');
        self::assertSelectorTextNotContains('body', 'Secret working title');
        self::assertSelectorTextNotContains('body', 'Someone else private comment');
        self::assertSelectorExists('a[href="/account/comments?page=2"]');
        $this->browser->request('GET', '/account/comments?page=2');
        self::assertSelectorCount(1, '.member-comment');
        $this->browser->request('GET', '/account/comments?page=3');
        self::assertResponseStatusCodeSame(404);
        $this->browser->request('GET', '/account/comments?page=0');
        self::assertResponseStatusCodeSame(404);
        $this->browser->request('GET', '/blog/history-story');
        self::assertSelectorExists('input[name="comment[authorName]"][value="existing-reader"][disabled]');
    }

    private function signIn(string $account, ?string $password = null): void
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => $account.'@example.test', '_password' => $password ?? $account.'-password-123']);
    }

    private function enableRegistration(): void
    {
        self::getContainer()->get(RegistrationSettings::class)->configure(true, 0);
    }
}
