<?php

declare(strict_types=1);

namespace App\Tests\Plugins\UI\Http;

use App\Tests\Support\ConfiguresAi;
use App\Tests\Support\TestDatabase;
use Cms89\Cms\Identity\Application\CreateAdministrator;
use Cms89\Cms\Identity\Domain\User;
use Cms89\Cms\Identity\Domain\UserRepository;
use Cms89\Cms\Identity\Infrastructure\Security\SecurityUser;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Plugins\Infrastructure\Composer\ComposerInstalledPackages;
use Composer\InstalledVersions;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class PluginAdminTest extends WebTestCase
{
    use ConfiguresAi;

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

    public function testEnablingAnAiPluginSaysWhatAiSettingsStillNeedAndOtherPluginsDoNot(): void
    {
        $this->browser->disableReboot();
        $this->useAiFixtures();
        $this->login();
        $crawler = $this->browser->request('GET', '/admin/plugins');
        $this->browser->submit($crawler->filter('[data-plugin-id="editorial-review"] form')->form());
        $this->browser->followRedirect();
        self::assertSelectorTextContains('.notice', 'Editorial review enabled.');
        self::assertSelectorTextContains('.notice-warning', 'Its AI features need a provider. Choose one and save its API key in AI settings.');

        $this->toggle();
        $this->browser->followRedirect();
        self::assertSelectorTextContains('.notice', 'Contact form enabled.');
        self::assertSelectorNotExists('.notice-warning');

        $this->configureAi('openai', key: null);
        $crawler = $this->browser->request('GET', '/admin/plugins');
        $this->browser->submit($crawler->filter('[data-plugin-id="classifieds"] form')->form());
        $this->browser->followRedirect();
        self::assertSelectorTextContains('.notice-warning', 'Its AI features need an API key. Add one in AI settings.');

        $this->browser->request('GET', '/admin/ai');
        self::assertSelectorTextContains('[data-ai-status]', 'API key needed');
        self::assertSelectorTextContains('[role="alert"]', 'No OpenAI API key is saved');
        self::assertSelectorTextContains('[data-ai-usage="editorial-review"] .status-badge', 'API key needed');
    }

    public function testEachPluginShowsTheVersionComposerInstalled(): void
    {
        $this->login();
        $this->browser->request('GET', '/admin/plugins');
        $installed = preg_replace('/^v(?=\d)/', '', (string) InstalledVersions::getPrettyVersion('cms89/captcha'));
        self::assertSelectorTextSame('[data-plugin-id="captcha"] .plugin-library-version', 'Version '.$installed);
        self::assertNull((new ComposerInstalledPackages())->version('acme/not-installed'));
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

    public function testSearchCountsAndActionRedirectKeepTheCurrentView(): void
    {
        $this->login();
        $crawler = $this->browser->request('GET', '/admin/plugins?q=CONTACT-FORM&status=disabled');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '[data-plugin-id]');
        self::assertSelectorTextContains('.filters [aria-current="page"]', 'Disabled 1');
        self::assertSelectorTextContains('.filters a[href="/admin/plugins?q=CONTACT-FORM&status=enabled"]', 'Enabled 0');
        self::assertInputValueSame('q', 'CONTACT-FORM');
        self::assertInputValueSame('status', 'disabled');

        $this->browser->submit($crawler->filter('[data-plugin-id="contact-form"] form')->form());
        self::assertResponseRedirects('/admin/plugins?q=CONTACT-FORM&status=disabled', 303);
        $crawler = $this->browser->followRedirect();
        self::assertSelectorTextContains('.notice[role="status"]', 'Contact form enabled.');
        self::assertSelectorTextContains('.content-library-empty h2', 'No matching plugins');
        self::assertSelectorExists('.content-library-empty a[href="/admin/plugins"]');
        self::assertSelectorTextContains('.filters [aria-current="page"]', 'Disabled 0');

        $this->browser->click($crawler->filter('.filters a[href="/admin/plugins?q=CONTACT-FORM&status=enabled"]')->link());
        self::assertSelectorTextContains('[data-plugin-id="contact-form"] .plugin-status', 'Enabled');
    }

    public function testSearchByDescriptionExplainsActivationRequirementsAndLinksToSettings(): void
    {
        $this->login();
        $this->browser->request('GET', '/admin/plugins?q=cloudflare');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '[data-plugin-id]');
        self::assertSelectorTextContains('#plugin-captcha-requirements', 'Save a Turnstile site key');
        self::assertSelectorExists('[data-plugin-id="captcha"] button[disabled][aria-describedby="plugin-captcha-requirements"]');
        self::assertSelectorExists('[data-plugin-id="captcha"] a[href^="/admin/plugins/captcha?"]');
    }

    public function testSettingsSaveAndInboxKeepTheFilteredPluginList(): void
    {
        $this->login();
        $list = '/admin/plugins?q=contact-form&status=disabled';
        $settings = '/admin/plugins/contact-form?'.http_build_query(['plugins' => ['q' => 'contact-form', 'status' => 'disabled']]);
        $crawler = $this->browser->request('GET', $list);
        self::assertSelectorExists('.sidebar-subitems a[href="'.$settings.'"]');
        $this->browser->click($crawler->filter('[data-plugin-id="contact-form"] a[href="'.$settings.'"]')->link());
        self::assertResponseIsSuccessful();
        $this->browser->submitForm('Save settings', ['contact_settings[buttonLabel]' => 'Write to the workshop']);
        self::assertResponseRedirects($settings, 303);
        $crawler = $this->browser->followRedirect();
        self::assertInputValueSame('contact_settings[buttonLabel]', 'Write to the workshop');
        $crawler = $this->browser->click($crawler->selectLink('Inbox')->link());
        self::assertResponseIsSuccessful();
        $crawler = $this->browser->click($crawler->filter('.settings-tabs')->selectLink('Settings')->link());
        $crawler = $this->browser->click($crawler->selectLink('Back to Plugins')->link());
        self::assertSelectorCount(1, '[data-plugin-id]');
        self::assertSelectorTextContains('.filters [aria-current="page"]', 'Disabled 1');
        $this->browser->submit($crawler->filter('[data-plugin-id="contact-form"] form')->form());
        self::assertResponseRedirects($list, 303);
        self::assertSame('Write to the workshop', self::getContainer()->get(PluginManager::class)->settings('contact-form')['buttonLabel']);
    }

    public function testInvalidFilterReturnsBadRequest(): void
    {
        $this->login();
        $this->browser->request('GET', '/admin/plugins?status=unknown');
        self::assertResponseStatusCodeSame(400);
    }

    public function testStaleAdminActionsDoNotUndoAnotherRequest(): void
    {
        $this->login();
        $crawler = $this->browser->request('GET', '/admin/plugins?status=disabled');
        $form = $crawler->filter('[data-plugin-id="contact-form"] form')->form();
        self::getContainer()->get(PluginManager::class)->enable('contact-form', 0);
        $this->browser->submit($form);
        self::assertResponseStatusCodeSame(409);
        self::assertSelectorTextContains('[data-plugin-id="contact-form"]', 'Reload');
        self::assertSelectorTextContains('[data-plugin-id="contact-form"] [role="alert"]', 'outside your current filters');
        self::assertSelectorExists('[data-plugin-id="contact-form"] form[action="/admin/plugins/contact-form/disable?status=disabled"]');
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
