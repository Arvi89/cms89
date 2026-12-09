<?php

declare(strict_types=1);

namespace App\Tests\Identity\UI\Http;

use App\Tests\Support\TestDatabase;
use App\Tests\Support\TestNetwork;
use Cms89\Cms\Identity\Application\ManageUsers;
use Cms89\Cms\Identity\Application\RegistrationSettings;
use Cms89\Cms\Identity\Domain\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class UsernameTest extends WebTestCase
{
    private KernelBrowser $browser;
    private string $readerId;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->setServerParameter('REMOTE_ADDR', TestNetwork::address());
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $users = self::getContainer()->get(ManageUsers::class);
        $users->create('admin@example.test', 'test-password-123', 'admin', 'Administrator', 'admin89');
        $this->readerId = $users->create('reader@example.test', 'test-password-123', 'user', 'Reader Name', 'reader89')->id;
    }

    public function testRegistrationRequiresAnAvailableUsernameAndSavesItInLowercase(): void
    {
        self::getContainer()->get(RegistrationSettings::class)->configure(true, 0);
        $this->browser->request('GET', '/register');
        self::assertSelectorExists('input[name="registration[username]"][autocomplete="nickname"]');
        self::assertSelectorExists('input[type="email"][name="registration[email]"][autocomplete="username"]');
        self::assertInputValueSame('registration[username]', '');
        $this->browser->submitForm('Create account', [
            'registration[username]' => 'READER89',
            'registration[displayName]' => 'Another Reader',
            'registration[email]' => 'new@example.test',
            'registration[plainPassword][first]' => 'test-password-123',
            'registration[plainPassword][second]' => 'test-password-123',
        ]);
        self::assertResponseStatusCodeSame(422);
        self::assertSelectorTextContains('body', 'This username is already taken.');
        self::assertNull(self::getContainer()->get(UserRepository::class)->findByEmail('new@example.test'));
        self::assertEmailCount(0);

        $this->browser->submitForm('Create account', [
            'registration[username]' => 'New-Reader',
            'registration[plainPassword][first]' => 'test-password-123',
            'registration[plainPassword][second]' => 'test-password-123',
        ]);
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('h1', 'Check your email');
        $user = self::getContainer()->get(UserRepository::class)->findByEmail('new@example.test');
        self::assertNotNull($user);
        self::assertSame('new-reader', $user->getUsername());
        self::assertSame('Another Reader', $user->getDisplayName());
        self::assertSame('user', $user->getRole());
        self::assertFalse($user->isEmailVerified());
        self::assertEmailCount(1);
    }

    public function testProfileValidatesUsernameAndSignsOutAfterChangingIt(): void
    {
        $this->signIn('reader');
        $this->browser->request('GET', '/account');
        self::assertInputValueSame('profile[username]', 'reader89');
        self::assertSelectorTextContains('body', 'shown with comments');
        $this->browser->submitForm('Save profile', ['profile[username]' => 'ADMIN89']);
        self::assertResponseStatusCodeSame(422);
        self::assertSelectorTextContains('body', 'This username is already taken.');
        self::assertSame('reader89', self::getContainer()->get(ManageUsers::class)->get($this->readerId)->username);

        foreach (['ab', 'contains spaces', '<admin>'] as $invalid) {
            $this->browser->submitForm('Save profile', ['profile[username]' => $invalid]);
            self::assertResponseStatusCodeSame(422);
            self::assertSame('reader89', self::getContainer()->get(ManageUsers::class)->get($this->readerId)->username);
        }

        $this->browser->submitForm('Save profile', ['profile[username]' => 'Arvi89']);
        self::assertResponseRedirects('/login', 303);
        self::assertSame('arvi89', self::getContainer()->get(ManageUsers::class)->get($this->readerId)->username);
        $this->browser->request('GET', '/account');
        self::assertResponseRedirects('http://localhost/login');

        $this->signIn('reader');
        $this->browser->request('GET', '/account');
        self::assertInputValueSame('profile[username]', 'arvi89');
        self::assertInputValueSame('profile[displayName]', 'Reader Name');
    }

    public function testAdministratorsCanCreateFindAndEditUsernames(): void
    {
        $this->signIn('admin');
        $this->browser->request('GET', '/admin/users/new');
        $this->browser->submitForm('Create user', [
            'user[username]' => 'New-Member',
            'user[email]' => 'member@example.test',
            'user[displayName]' => 'Member Name',
            'user[password][first]' => 'test-password-123',
            'user[password][second]' => 'test-password-123',
        ]);
        self::assertResponseRedirects();
        $this->browser->followRedirect();
        self::assertInputValueSame('user[username]', 'new-member');
        $member = self::getContainer()->get(UserRepository::class)->findByEmail('member@example.test');
        self::assertNotNull($member);
        $memberId = $member->getId();

        $this->browser->submitForm('Save user', ['user[username]' => 'Reader89']);
        self::assertResponseStatusCodeSame(422);
        self::assertSelectorTextContains('[role="alert"]', 'This username is already taken.');
        self::assertSame('new-member', self::getContainer()->get(ManageUsers::class)->get($memberId)->username);
        $this->browser->submitForm('Save user', ['user[username]' => 'Member-Edited']);
        self::assertResponseRedirects();
        $this->browser->request('GET', '/admin/users');
        self::assertSelectorTextContains('table', '@member-edited');
        self::assertSelectorExists('tr[data-library-search-text*="member-edited"]');

        $this->browser->restart();
        $this->signIn('member');
        $this->browser->request('GET', '/account');
        self::assertInputValueSame('profile[username]', 'member-edited');
        self::assertInputValueSame('profile[displayName]', 'Member Name');
    }

    private function signIn(string $account): void
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', [
            '_username' => $account.'@example.test', '_password' => 'test-password-123',
        ]);
        self::assertResponseRedirects();
    }
}
