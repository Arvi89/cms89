<?php

declare(strict_types=1);

namespace App\Tests\Identity\UI\Http;

use App\Tests\Support\TestDatabase;
use App\Tests\Support\TestNetwork;
use Cms89\Cms\Identity\Application\CreateAdministrator;
use Cms89\Cms\Identity\Application\ManageUsers;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\Attributes\Group;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

#[Group('database')]
final class UserManagementTest extends WebTestCase
{
    private KernelBrowser $browser;
    private string $editorId;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->setServerParameter('REMOTE_ADDR', TestNetwork::address());
        $em = self::getContainer()->get(EntityManagerInterface::class);
        TestDatabase::reset($em);
        (self::getContainer()->get(CreateAdministrator::class))('admin@example.test', 'test-password-123');
        $this->editorId = self::getContainer()->get(ManageUsers::class)->create('editor@example.test', 'test-password-123', 'editor')->id;
    }

    public function testUserManagementRequiresAdministratorWhileEditorsCanUseContentAndMedia(): void
    {
        $this->browser->request('GET', '/admin/users');
        self::assertResponseRedirects('http://localhost/login');
        $this->login('editor@example.test', target: 'http://localhost/admin/users');
        foreach (['/admin/users', '/admin/users/new', '/admin/users/'.$this->editorId.'/edit', '/admin/site/navigation'] as $url) {
            $this->browser->request('GET', $url);
            self::assertResponseStatusCodeSame(403);
        }
        foreach (['/admin/pages', '/admin/editor/new', '/admin/media'] as $url) {
            $this->browser->request('GET', $url);
            self::assertResponseIsSuccessful();
            self::assertSelectorNotExists('.sidebar a[href="/admin/users"]');
            self::assertSelectorNotExists('.sidebar a[href="/admin/site/navigation"]');
        }
        $this->browser->request('GET', '/');
        self::assertSelectorNotExists('a[href="/admin/site/navigation"]');
        $this->browser->click($this->browser->getCrawler()->filter('a.site-workspace-link')->link());
        self::assertRouteSame('admin_home');
        self::assertSelectorTextSame('h1', 'Overview');
    }

    public function testAdministratorCanCreateAnEditorWhoCanThenSignIn(): void
    {
        $this->login();
        $this->browser->request('GET', '/admin/users');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('.sidebar a[href="/admin/users"][aria-current="page"]');
        self::assertSelectorNotExists('.sidebar a[href="/admin/pages"][aria-current="page"]');
        self::assertSelectorTextContains('table', 'editor@example.test');
        self::assertSelectorExists('input[type="search"][data-library-search]');
        self::assertSelectorExists('button[data-library-filter="all"][aria-pressed="true"]');
        self::assertSelectorTextContains('[data-result-count][role="status"]', '2 users');
        self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('no-store'));

        $this->browser->request('GET', '/admin/users/new');
        $this->browser->submitForm('Create user', $this->createFields('NEW@example.test'));
        self::assertResponseRedirects();
        $this->browser->followRedirect();
        self::assertSelectorTextContains('main > .notice[role="status"]', 'User created.');
        self::assertInputValueSame('user[email]', 'new@example.test');
        self::assertInputValueSame('user[password][first]', '');

        $this->browser->restart();
        $this->login('new@example.test');
        $this->browser->request('GET', '/admin/pages');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('#workspace-account > summary', 'Editor');
    }

    public function testAdministratorCanEditEmailAndRoleWithoutChangingThePassword(): void
    {
        $this->login();
        $this->browser->request('GET', '/admin/users/'.$this->editorId.'/edit');
        $this->browser->submitForm('Save user', [
            'user[email]' => 'renamed@example.test',
            'user[role]' => 'admin',
            'user[active]' => true,
            'user[password][first]' => '',
            'user[password][second]' => '',
        ]);
        self::assertResponseRedirects();
        $this->browser->followRedirect();
        self::assertSelectorTextContains('main > .notice[role="status"]', 'User saved.');
        self::assertInputValueSame('user[email]', 'renamed@example.test');
        self::assertSelectorExists('select[name="user[role]"] option[value="admin"][selected]');

        $this->browser->restart();
        $this->login('renamed@example.test');
        $this->browser->request('GET', '/admin/users');
        self::assertResponseIsSuccessful();
    }

    public function testDeactivatedAccountCannotSignIn(): void
    {
        $this->login();
        $this->browser->request('GET', '/admin/users/'.$this->editorId.'/edit');
        $this->browser->submitForm('Save user', [
            'user[email]' => 'editor@example.test',
            'user[role]' => 'editor',
            'user[active]' => false,
        ]);
        self::assertResponseRedirects();
        $this->browser->followRedirect();
        self::assertCheckboxNotChecked('user[active]');

        $this->browser->restart();
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'editor@example.test', '_password' => 'test-password-123']);
        self::assertResponseRedirects('http://localhost/login');
        $this->browser->request('GET', '/admin/pages');
        self::assertResponseRedirects('http://localhost/login');
    }

    public function testInvalidInputAndCsrfDoNotCreateUsersOrRedisplayPasswords(): void
    {
        $this->login();
        foreach ([
            $this->createFields('editor@example.test'),
            array_replace($this->createFields('weak@example.test'), ['user[password][first]' => 'short', 'user[password][second]' => 'short']),
            array_replace($this->createFields('mismatch@example.test'), ['user[password][second]' => 'different-password-123']),
            array_replace($this->createFields('csrf@example.test'), ['user[_token]' => 'invalid']),
        ] as $fields) {
            $this->browser->request('GET', '/admin/users/new');
            $this->browser->submitForm('Create user', $fields);
            self::assertResponseStatusCodeSame(422);
            self::assertInputValueSame('user[password][first]', '');
            self::assertInputValueSame('user[password][second]', '');
        }
        self::assertCount(2, self::getContainer()->get(ManageUsers::class)->list());
    }

    public function testSelfRoleAndActiveControlsAreProtectedAndMissingUserReturns404(): void
    {
        $this->login();
        $users = self::getContainer()->get(ManageUsers::class)->list();
        $account = array_values(array_filter($users, static fn ($user) => 'admin@example.test' === $user->email))[0];
        $crawler = $this->browser->request('GET', '/admin/users/'.$account->id.'/edit');
        self::assertSelectorExists('select[name="user[role]"][disabled]');
        self::assertSelectorExists('input[name="user[active]"][disabled]');
        $token = $crawler->filter('input[name="user[_token]"]')->attr('value');
        $this->browser->request('POST', '/admin/users/'.$account->id.'/edit', ['user' => [
            'username' => $account->username,
            'email' => 'admin@example.test',
            'role' => 'editor',
            'active' => false,
            'password' => ['first' => '', 'second' => ''],
            'version' => $account->version,
            '_token' => $token,
        ]]);
        self::assertResponseRedirects();
        $saved = self::getContainer()->get(ManageUsers::class)->get($account->id);
        self::assertSame('admin', $saved->role);
        self::assertTrue($saved->active);
        $this->login();
        $this->browser->request('GET', '/admin/users/'.str_repeat('f', 32).'/edit');
        self::assertResponseStatusCodeSame(404);
    }

    public function testStaleEditReturnsConflictWithoutOverwritingTheAccount(): void
    {
        $this->login();
        $crawler = $this->browser->request('GET', '/admin/users/'.$this->editorId.'/edit');
        $form = $crawler->selectButton('Save user')->form();
        $users = self::getContainer()->get(ManageUsers::class);
        $version = $users->get($this->editorId)->version;
        $users->update($this->editorId, 'changed@example.test', 'editor', true, null, 'admin@example.test', $version);
        $this->browser->submit($form, ['user[email]' => 'outdated@example.test']);
        self::assertResponseStatusCodeSame(409);
        self::assertSelectorTextContains('[role="alert"]', 'could not be saved');
        self::assertSame('changed@example.test', self::getContainer()->get(ManageUsers::class)->get($this->editorId)->email);
    }

    public function testAdministratorCanSetANewPassword(): void
    {
        $this->login();
        $this->browser->request('GET', '/admin/users/'.$this->editorId.'/edit');
        $this->browser->submitForm('Save user', [
            'user[password][first]' => 'replacement-password-123',
            'user[password][second]' => 'replacement-password-123',
        ]);
        self::assertResponseRedirects();
        $this->browser->restart();
        $this->login('editor@example.test', 'replacement-password-123');
        $this->browser->request('GET', '/admin/pages');
        self::assertResponseIsSuccessful();
    }

    public function testSavingOwnAccountReturnsToSignInWithUpdatedDetails(): void
    {
        $this->login();
        $users = self::getContainer()->get(ManageUsers::class)->list();
        $account = array_values(array_filter($users, static fn ($user) => 'admin@example.test' === $user->email))[0];
        $this->browser->request('GET', '/admin/users/'.$account->id.'/edit');
        $this->browser->submitForm('Save user', ['user[email]' => 'my-new-address@example.test']);
        self::assertResponseRedirects('/login');
        $this->browser->request('GET', '/admin/pages');
        self::assertResponseRedirects('http://localhost/login');
        $this->browser->followRedirect();
        self::assertSelectorTextContains('[role="status"]', 'Sign in again with your updated details.');
        self::assertSelectorExists('form[action="/login"]');
        $this->browser->submitForm('Sign in', [
            '_username' => 'my-new-address@example.test',
            '_password' => 'test-password-123',
        ]);
        self::assertResponseRedirects('http://localhost/admin/pages');
        $this->browser->request('GET', '/admin/users/'.$account->id.'/edit');
        self::assertResponseIsSuccessful();
        self::assertInputValueSame('user[email]', 'my-new-address@example.test');
    }

    private function login(string $email = 'admin@example.test', string $password = 'test-password-123', string $target = '/admin'): void
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => $email, '_password' => $password]);
        self::assertResponseRedirects($target);
    }

    private function createFields(string $email): array
    {
        return [
            'user[username]' => strtolower(strstr($email, '@', true)),
            'user[email]' => $email,
            'user[role]' => 'editor',
            'user[password][first]' => 'test-password-123',
            'user[password][second]' => 'test-password-123',
        ];
    }
}
