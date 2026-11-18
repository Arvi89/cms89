<?php

declare(strict_types=1);

namespace App\Tests\Plugins\UI\Http;

use App\Identity\Application\CreateAdministrator;
use App\Identity\Domain\User;
use App\Identity\Domain\UserRepository;
use App\Identity\Infrastructure\Security\SecurityUser;
use App\Plugins\Contracts\PluginManager;
use App\Tests\Support\TestDatabase;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class PluginAdminTest extends WebTestCase
{
    private KernelBrowser $browser;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
    }

    public function testPluginAdministrationRequiresAnAdministrator(): void
    {
        $this->browser->request('GET', '/admin/plugins');
        self::assertResponseRedirects('/login');
        $users = self::getContainer()->get(UserRepository::class);
        $editor = new User('editor@example.test', 'unused-hash', 'editor');
        $users->save($editor);
        $this->browser->loginUser(new SecurityUser($editor));
        $this->browser->request('GET', '/admin/plugins');
        self::assertResponseStatusCodeSame(403);
        $this->browser->request('POST', '/admin/plugins/contact-form/enable');
        self::assertResponseStatusCodeSame(403);
    }

    public function testAdminCanEnableDisableAndReenableWithoutLosingSettings(): void
    {
        $this->login();
        $manager = self::getContainer()->get(PluginManager::class);
        $settings = $manager->settings('contact-form');
        $configured = $manager->configure('contact-form', 0, $settings);
        $this->browser->request('GET', '/admin/plugins');
        self::assertSelectorTextContains('[data-plugin-id="contact-form"]', 'Disabled');
        self::assertSelectorExists('[data-plugin-id="contact-form"] a[href="/admin/plugins/contact-form"]');
        $this->toggle();
        self::assertResponseRedirects('/admin/plugins', 303);
        $this->browser->followRedirect();
        self::assertSelectorTextContains('[data-plugin-id="contact-form"]', 'Enabled');
        $this->toggle();
        self::assertResponseRedirects('/admin/plugins', 303);
        $this->browser->followRedirect();
        self::assertSelectorTextContains('[data-plugin-id="contact-form"]', 'Disabled');
        $current = self::getContainer()->get(PluginManager::class)->get('contact-form');
        self::assertGreaterThan($configured->version, $current->version);
        self::assertSame($settings, $current->settings);
        $this->toggle();
        self::assertResponseRedirects('/admin/plugins', 303);
        self::assertTrue(self::getContainer()->get(PluginManager::class)->isEnabled('contact-form'));
    }

    public function testInvalidCsrfCannotEnableAPlugin(): void
    {
        $this->login();
        $crawler = $this->browser->request('GET', '/admin/plugins');
        $form = $crawler->filter('[data-plugin-id="contact-form"] form')->form();
        $form['plugin_switch_contact-form[_token]'] = 'invalid';
        $this->browser->submit($form);
        self::assertResponseStatusCodeSame(422);
        self::assertFalse(self::getContainer()->get(PluginManager::class)->isEnabled('contact-form'));
    }

    public function testStaleAdminActionsDoNotUndoAnotherRequest(): void
    {
        $this->login();
        $crawler = $this->browser->request('GET', '/admin/plugins');
        $form = $crawler->filter('[data-plugin-id="contact-form"] form')->form();
        self::getContainer()->get(PluginManager::class)->enable('contact-form', 0);
        $this->browser->submit($form);
        self::assertResponseStatusCodeSame(409);
        self::assertSelectorTextContains('[data-plugin-id="contact-form"]', 'Reload');
        self::assertTrue(self::getContainer()->get(PluginManager::class)->isEnabled('contact-form'));
    }

    private function toggle(): void
    {
        $crawler = $this->browser->request('GET', '/admin/plugins');
        $this->browser->submit($crawler->filter('[data-plugin-id="contact-form"] form')->form());
    }

    private function login(): void
    {
        (self::getContainer()->get(CreateAdministrator::class))('admin@example.test', 'test-password-123');
        $user = self::getContainer()->get(UserRepository::class)->findByEmail('admin@example.test');
        self::assertNotNull($user);
        $this->browser->loginUser(new SecurityUser($user));
    }
}
