<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Identity\Application\ManageUsers;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Site\Contracts\SiteConfiguration;
use Cms89\ContactForm\Domain\Submission;
use Cms89\ContactForm\Domain\SubmissionRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class ContactFormTest extends WebTestCase
{
    private KernelBrowser $browser;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->setServerParameter('REMOTE_ADDR', '2001:db8::'.bin2hex(random_bytes(2)));
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $users = self::getContainer()->get(ManageUsers::class);
        $users->create('contact-admin@example.test', 'test-password-123', 'admin');
        $users->create('contact-editor@example.test', 'test-password-123', 'editor');
        $users->create('contact-user@example.test', 'test-password-123', 'user', 'Member', 'contact-reader');
    }

    private function plugins(): PluginManager
    {
        return self::getContainer()->get(PluginManager::class);
    }

    private function enable(): void
    {
        $this->plugins()->enable('contact-form', $this->plugins()->get('contact-form')->version);
    }

    private function submissions(): SubmissionRepository
    {
        return self::getContainer()->get(SubmissionRepository::class);
    }

    private function login(string $email = 'contact-admin@example.test'): void
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => $email, '_password' => 'test-password-123']);
        self::assertResponseRedirects();
    }

    private function send(string $message = 'A question about your work.', string $name = 'A reader'): void
    {
        $this->browser->request('GET', '/forms/contact');
        $this->browser->submitForm('Send message', [
            'contact[name]' => $name, 'contact[email]' => 'reader@example.test', 'contact[message]' => $message,
        ]);
    }

    private function document(): array
    {
        return ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'A page around the form.']]],
            ['type' => 'dynamicBlock', 'attrs' => ['name' => 'contact.form', 'settings' => []]],
        ]];
    }

    public function testDisabledByDefaultAndPrivateAdministrationRequiresAnAdministrator(): void
    {
        $this->browser->request('GET', '/forms/contact');
        self::assertResponseStatusCodeSame(404);
        $this->browser->request('POST', '/forms/contact', ['contact' => ['name' => 'Reader', 'email' => 'reader@example.test', 'message' => 'Do not save.']]);
        self::assertResponseStatusCodeSame(404);
        self::assertSame(0, $this->submissions()->count());
        $this->browser->request('GET', '/admin/plugins/contact-form/inbox');
        self::assertResponseRedirects('http://localhost/login');
        foreach (['contact-editor@example.test', 'contact-user@example.test'] as $email) {
            $this->browser->restart();
            $this->login($email);
            foreach (['/admin/plugins/contact-form', '/admin/plugins/contact-form/inbox'] as $url) {
                $this->browser->request('GET', $url);
                self::assertResponseStatusCodeSame(403);
            }
        }
    }

    public function testUnreadInboxFilterShowsOnlyOutstandingMessagesAndClearsAfterMarkingRead(): void
    {
        $read = new Submission('Read visitor', 'read@example.test', 'An already read message.');
        $read->markRead();
        $unread = new Submission('Unread visitor', 'unread@example.test', 'A message still awaiting attention.');
        $this->submissions()->save($read);
        $this->submissions()->save($unread);
        $this->login();
        $crawler = $this->browser->request('GET', '/admin/plugins/contact-form/inbox?status=unread');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '.contact-message');
        self::assertSelectorTextContains('.contact-message', 'Unread visitor');
        self::assertSelectorTextNotContains('.contact-message', 'Read visitor');
        self::assertSelectorTextContains('main [role="status"]', 'disabled');
        $this->browser->click($crawler->filter('.contact-message a')->link());
        $this->browser->submitForm('Mark as read');
        self::assertResponseRedirects('/admin/plugins/contact-form/inbox/'.$unread->getId().'?status=unread', 303);
        $crawler = $this->browser->followRedirect();
        $this->browser->click($crawler->filter('.contact-admin > a')->link());
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(0, '.contact-message');
        self::assertSelectorTextContains('.empty-state', 'No unread messages');
        $this->browser->request('GET', '/admin/plugins/contact-form/inbox?status=invalid');
        self::assertResponseStatusCodeSame(404);
        $this->browser->request('GET', '/admin/plugins/contact-form/inbox');
        self::assertSelectorCount(2, '.contact-message');
    }

    public function testReviewingTheLastUnreadMessageOnAPageReturnsToTheFilteredInbox(): void
    {
        $submissions = $this->submissions();
        foreach (range(1, 21) as $index) {
            $submissions->save(new Submission('Visitor '.$index, 'visitor'.$index.'@example.test', 'A question for the workshop.'));
        }
        $this->login();
        $crawler = $this->browser->request('GET', '/admin/plugins?q=contact&status=disabled');
        $crawler = $this->browser->click($crawler->filter('[data-plugin-id="contact-form"] .plugin-review-links a')->link());
        $crawler = $this->browser->click($crawler->selectLink('Older messages')->link());
        self::assertSelectorCount(1, '.contact-message');
        $this->browser->click($crawler->filter('.contact-message a')->link());
        $this->browser->submitForm('Mark as read');
        self::assertResponseRedirects(expectedCode: 303);
        $crawler = $this->browser->followRedirect();
        $this->browser->click($crawler->filter('.contact-admin > a')->link());
        $pluginQuery = http_build_query(['plugins' => ['q' => 'contact', 'status' => 'disabled']]);
        self::assertResponseRedirects('/admin/plugins/contact-form/inbox?'.$pluginQuery.'&status=unread');
        $this->browser->followRedirect();
        self::assertSelectorCount(20, '.contact-message');
        self::assertSelectorExists('.breadcrumbs a[href="/admin/plugins?q=contact&status=disabled#plugin-contact-form"]');
    }

    public function testVisitorsSubmitToThePrivateInboxAndAllMessageFieldsAreEscaped(): void
    {
        $this->enable();
        $this->send("<script>alert(1)</script>\nSecond line.", 'Public <reader>');
        self::assertResponseRedirects('/forms/contact', 303);
        $this->browser->followRedirect();
        self::assertSelectorTextContains('[role="status"]', 'saved for the site administrator');
        self::assertSelectorCount(1, 'h1');
        self::assertSelectorTextContains('h1', 'Say hello');
        self::assertSelectorNotExists('.contact-form-section h2');
        self::assertSame(1, $this->submissions()->count());
        $submission = $this->submissions()->latest(0, 20)[0];
        self::assertSame('reader@example.test', $submission->getEmail());
        $id = $submission->getId();
        $this->login();
        $this->browser->request('GET', '/admin/plugins/contact-form/inbox');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.contact-message', 'Public <reader>');
        $this->browser->request('GET', '/admin/plugins/contact-form/inbox/'.$id);
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.contact-message-body', '<script>alert(1)</script>');
        self::assertSelectorNotExists('.contact-message-detail script');
        self::assertNull($this->submissions()->find($id)->getReadAt());
        $this->browser->request('POST', '/admin/plugins/contact-form/inbox/'.$id.'/read', ['_token' => 'invalid']);
        self::assertResponseStatusCodeSame(403);
        self::assertNull($this->submissions()->find($id)->getReadAt());
        $this->browser->request('GET', '/admin/plugins/contact-form/inbox/'.$id);
        $this->browser->submitForm('Mark as read');
        self::assertResponseRedirects('/admin/plugins/contact-form/inbox/'.$id, 303);
        self::assertNotNull($this->submissions()->find($id)->getReadAt());
        $this->browser->restart();
        $this->browser->request('GET', '/forms/contact');
        self::assertSelectorTextNotContains('body', 'reader@example.test');
        self::assertSelectorTextNotContains('body', 'Second line.');
    }

    public function testStandaloneIntroductionAndSiteEmailStaySeparateFromTheReusableForm(): void
    {
        $this->enable();
        $plugin = $this->plugins()->get('contact-form');
        $this->plugins()->configure('contact-form', $plugin->version, [
            ...$plugin->settings, 'heading' => 'Talk to Arvi', 'introduction' => 'A question about <software>?',
        ]);
        $this->browser->request('GET', '/forms/contact');
        self::assertResponseIsSuccessful();
        self::assertSelectorNotExists('.contact-page-email');

        $site = self::getContainer()->get(SiteConfiguration::class);
        $settings = $site->get();
        $site->saveIdentity($settings->version, [...$settings->identity, 'contactEmail' => 'hello@example.test', 'socialLinks' => [['label' => 'Our <profile>', 'url' => 'https://example.test/profile']]]);
        $this->browser->request('GET', '/forms/contact');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, 'main h1');
        self::assertSelectorTextContains('.article-header h1', 'Talk to Arvi');
        self::assertSelectorTextContains('.article-header .contact-page-introduction', 'A question about <software>?');
        self::assertSelectorTextContains('.contact-page-email a[href="mailto:hello@example.test"]', 'hello@example.test');
        self::assertSelectorTextContains('.contact-page-social a[href="https://example.test/profile"][rel="me noopener"]', 'Our <profile>');
        self::assertSelectorCount(1, '.contact-page-social .site-social-link');
        self::assertSelectorNotExists('.contact-page-social profile');
        self::assertSelectorNotExists('.contact-form-section .contact-form-introduction, .article-header software');
        self::assertSelectorCount(2, '.contact-form-identity input');
        self::assertSelectorCount(1, 'form[name="contact"] textarea');

        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'Contact in a page', 'contact-layout', $this->document());
        $pages->publish($page->id, $page->version);
        $this->browser->request('GET', '/contact-layout');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.contact-form-section h2', 'Talk to Arvi');
        self::assertSelectorTextContains('.contact-form-introduction', 'A question about <software>?');
        self::assertSelectorNotExists('.contact-page-introduction, .contact-page-email, .contact-page-social, .contact-form-introduction software');
        self::assertSame(0, $this->submissions()->count());
    }

    public function testEmbeddedSubmissionsNotifyAdministratorsUntilExplicitlyMarkedRead(): void
    {
        $this->enable();
        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'Get in touch', 'notify-contact', $this->document());
        $pages->publish($page->id, $page->version);
        $this->browser->request('GET', '/notify-contact');
        $this->browser->submitForm('Send message', [
            'contact[name]' => 'A visitor', 'contact[email]' => 'visitor@example.test',
            'contact[message]' => 'Please get back to me about this private question.',
        ]);
        self::assertResponseRedirects('/forms/contact', 303);
        $id = $this->submissions()->latest(0, 1)[0]->getId();

        $this->login();
        foreach (['/admin', '/admin/pages'] as $url) {
            $this->browser->request('GET', $url);
            self::assertResponseIsSuccessful();
            self::assertSelectorCount(1, '.attention-menu-item[data-attention-id="contact-form.unread"]');
            self::assertSelectorTextContains('.attention-menu-item[data-attention-id="contact-form.unread"]', 'Contact messages');
            self::assertSelectorTextContains('.attention-menu-item[data-attention-id="contact-form.unread"] .review-count', '1');
            self::assertSelectorTextContains('.sidebar-link[href="/admin/plugins/contact-form/inbox?status=unread"] .sidebar-count', '1');
        }
        $this->browser->request('GET', '/admin/plugins');
        self::assertSelectorTextContains('.sidebar-subitems a[href="/admin/plugins/contact-form"]', 'Contact form');
        self::assertSelectorTextContains('.sidebar-subitems a[href="/admin/plugins/contact-form/inbox?status=unread"]', 'Contact messages');
        $this->browser->click($this->browser->getCrawler()->filter('.attention-menu-item[data-attention-id="contact-form.unread"]')->link());
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '.contact-message.is-unread');
        self::assertSelectorCount(1, '.sidebar [aria-current="page"]');
        self::assertSelectorExists('.sidebar a[href="/admin/plugins/contact-form/inbox?status=unread"][aria-current="page"]');
        $this->browser->request('GET', '/admin/plugins/contact-form/inbox?page=1&status=unread');
        self::assertSelectorCount(1, '.sidebar [aria-current="page"]');
        self::assertSelectorExists('.sidebar a[href="/admin/plugins/contact-form/inbox?status=unread"][aria-current="page"]');
        $this->browser->request('GET', '/admin/plugins/contact-form/inbox/'.$id);
        self::assertSelectorExists('.attention-menu-item[data-attention-id="contact-form.unread"]');
        self::assertNull($this->submissions()->find($id)->getReadAt());
        $this->browser->submitForm('Mark as read');
        self::assertResponseRedirects('/admin/plugins/contact-form/inbox/'.$id, 303);
        $this->browser->request('GET', '/admin/pages');
        self::assertSelectorNotExists('.attention-menu-item[data-attention-id="contact-form.unread"]');
        self::assertSelectorNotExists('.sidebar-link[href="/admin/plugins/contact-form"] .sidebar-count');

        $this->browser->restart();
        $this->login('contact-editor@example.test');
        $this->browser->request('GET', '/admin/pages');
        self::assertSelectorNotExists('[data-attention-id="contact-form.unread"]');
        self::assertSelectorTextNotContains('body', 'visitor@example.test');
    }

    public function testSignedInDetailsArePrefilledAndLockedAcrossStandaloneAndEmbeddedForms(): void
    {
        $this->enable();
        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'Contact us', 'contact-account', $this->document());
        $pages->publish($page->id, $page->version);
        $this->login('contact-user@example.test');
        foreach (['/forms/contact', '/contact-account'] as $url) {
            $this->browser->request('GET', $url);
            self::assertResponseIsSuccessful();
            self::assertInputValueSame('contact[name]', 'contact-reader');
            self::assertSelectorTextContains('label[for="contact_name"]', 'Username');
            self::assertInputValueSame('contact[email]', 'contact-user@example.test');
            self::assertSelectorExists('input[name="contact[name]"][disabled]');
            self::assertSelectorExists('input[name="contact[email]"][disabled]');
            self::assertSelectorNotExists('textarea[name="contact[message]"][disabled]');
            self::assertSelectorExists('input[name="contact[_token]"]');
            self::assertSelectorTextContains('.contact-form', 'Your signed-in username is used');
            self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('private'));
            self::assertFalse($this->browser->getResponse()->headers->hasCacheControlDirective('public'));
            self::assertNull($this->browser->getResponse()->headers->getCacheControlDirective('s-maxage'));
        }
        $this->browser->restart();
        $this->browser->request('GET', '/contact-account');
        self::assertResponseIsSuccessful();
        self::assertInputValueSame('contact[name]', '');
        self::assertInputValueSame('contact[email]', '');
        self::assertSelectorNotExists('form[name="contact"] input[disabled]');
        self::assertStringNotContainsString('contact-user@example.test', (string) $this->browser->getResponse()->getContent());
    }

    public function testSignedInSubmissionsIgnoreForgedAndMissingIdentityFields(): void
    {
        $this->enable();
        $this->login('contact-user@example.test');
        $crawler = $this->browser->request('GET', '/forms/contact');
        $token = $crawler->filter('input[name="contact[_token]"]')->attr('value');
        $this->browser->request('POST', '/forms/contact', ['contact' => [
            'name' => 'Someone else', 'email' => 'not an email', 'message' => '', '_token' => $token,
        ]]);
        self::assertResponseStatusCodeSame(422);
        self::assertInputValueSame('contact[name]', 'contact-reader');
        self::assertInputValueSame('contact[email]', 'contact-user@example.test');
        self::assertSelectorExists('input[name="contact[name]"][disabled]');
        self::assertSelectorExists('input[name="contact[email]"][disabled]');
        self::assertSame(0, $this->submissions()->count());

        $token = $this->browser->getCrawler()->filter('input[name="contact[_token]"]')->attr('value');
        $this->browser->request('POST', '/forms/contact', ['contact' => [
            'name' => 'Someone else', 'email' => 'impostor@example.test',
            'message' => 'Account details must be authoritative.', '_token' => $token,
        ]]);
        self::assertResponseRedirects('/forms/contact', 303);
        $submission = $this->submissions()->latest(0, 20)[0];
        self::assertSame('contact-reader', $submission->getName());
        self::assertSame('contact-user@example.test', $submission->getEmail());

        $this->browser->request('GET', '/forms/contact');
        $this->browser->submitForm('Send message', ['contact[message]' => 'Disabled fields are not submitted by browsers.']);
        self::assertResponseRedirects('/forms/contact', 303);
        self::assertSame(2, $this->submissions()->count());
        foreach ($this->submissions()->latest(0, 20) as $submission) {
            self::assertSame('contact-reader', $submission->getName());
            self::assertSame('contact-user@example.test', $submission->getEmail());
        }
    }

    public function testInvalidCsrfAndInvalidInputKeepWritingWithoutSavingAndTheHoneypotIsDiscarded(): void
    {
        $this->enable();
        $this->browser->request('POST', '/forms/contact', ['contact' => [
            'name' => 'Reader', 'email' => 'reader@example.test', 'message' => 'Keep my message.', '_token' => 'invalid',
        ]]);
        self::assertResponseStatusCodeSame(422);
        self::assertInputValueSame('contact[name]', 'Reader');
        self::assertSelectorTextContains('textarea[name="contact[message]"]', 'Keep my message.');
        self::assertSame(0, $this->submissions()->count());
        $crawler = $this->browser->request('GET', '/forms/contact');
        $token = $crawler->filter('input[name="contact[_token]"]')->attr('value');
        $this->browser->request('POST', '/forms/contact', ['contact' => [
            'name' => 'Reader', 'email' => 'invalid email', 'message' => 'Keep this too.', '_token' => $token,
        ]]);
        self::assertResponseStatusCodeSame(422);
        self::assertSame(0, $this->submissions()->count());
        $this->browser->request('GET', '/forms/contact');
        $this->browser->submitForm('Send message', [
            'contact[name]' => 'Reader', 'contact[email]' => 'reader@example.test', 'contact[message]' => 'Bot message.',
            'contact[website]' => 'https://spam.example.test',
        ]);
        self::assertResponseRedirects('/forms/contact', 303);
        self::assertSame(0, $this->submissions()->count());
    }

    public function testTheSixthSubmissionIsRateLimitedAndRetainsItsText(): void
    {
        $this->enable();
        for ($number = 1; $number <= 5; ++$number) {
            $this->send('Message '.$number);
            self::assertResponseRedirects('/forms/contact', 303);
        }
        $this->send('Keep the sixth message.');
        self::assertResponseStatusCodeSame(429);
        self::assertResponseHasHeader('Retry-After');
        self::assertSelectorTextContains('textarea[name="contact[message]"]', 'Keep the sixth message.');
        self::assertSame(5, $this->submissions()->count());
    }

    public function testDisablePreservesSettingsSubmissionsAndEditablePageContentThenReenableRestoresTheForm(): void
    {
        $this->enable();
        $plugin = $this->plugins()->get('contact-form');
        $this->plugins()->configure('contact-form', $plugin->version, [...$plugin->settings, 'heading' => 'Ask Arvi']);
        $this->send();
        self::assertResponseRedirects('/forms/contact', 303);
        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'Get in touch', 'contact', $this->document());
        $pages->publish($page->id, $page->version);
        $this->browser->request('GET', '/contact');
        self::assertSelectorExists('form[name="contact"]');
        self::assertSelectorTextContains('.contact-form-section h2', 'Ask Arvi');
        $this->plugins()->disable('contact-form', $this->plugins()->get('contact-form')->version);
        $this->browser->request('GET', '/forms/contact');
        self::assertResponseStatusCodeSame(404);
        $this->browser->request('GET', '/contact');
        self::assertResponseIsSuccessful();
        self::assertSelectorNotExists('form[name="contact"]');
        self::assertSelectorTextContains('body', 'A page around the form.');
        $pages = self::getContainer()->get(PageEditor::class);
        $stored = $pages->get($page->id);
        $resaved = $pages->save($stored->id, $stored->version, 'Still editable', $stored->slug, $stored->document);
        self::assertSame($stored->document, $resaved->document);
        self::assertSame('Ask Arvi', $this->plugins()->settings('contact-form')['heading']);
        self::assertSame(1, $this->submissions()->count());
        $this->login();
        $this->browser->request('GET', '/admin/plugins/contact-form/inbox');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.contact-message', 'A reader');
        $this->plugins()->enable('contact-form', $this->plugins()->get('contact-form')->version);
        $this->browser->request('GET', '/contact');
        self::assertSelectorExists('form[name="contact"]');
        self::assertSelectorTextContains('.contact-form-section h2', 'Ask Arvi');
    }

    public function testThemePreviewsKeepStandaloneAndEmbeddedContactFormsInert(): void
    {
        $this->enable();
        $this->login();
        $this->browser->request('GET', '/forms/contact?theme_preview=editorial');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('body[data-theme-preview="editorial"]');
        self::assertSelectorExists('form[name="contact"] input[name="contact[name]"][disabled]');
        self::assertSelectorTextContains('.contact-form-section', 'Messages cannot be sent here.');
        self::assertSelectorNotExists('input[name="contact[_token]"]');

        $this->browser->request('POST', '/forms/contact?theme_preview=editorial', ['contact' => [
            'name' => 'Preview reader', 'email' => 'preview@example.test', 'message' => 'Do not save this preview.',
        ]]);
        self::assertResponseStatusCodeSame(405);
        self::assertSame(0, $this->submissions()->count());

        $pages = self::getContainer()->get(PageEditor::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'Contact preview', 'contact-preview', $this->document());
        $pages->publish($page->id, $page->version);
        $this->browser->request('GET', '/contact-preview?theme_preview=editorial');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('form[name="contact"] textarea[disabled]');
        self::assertSelectorTextContains('.contact-form-section', 'Messages cannot be sent here.');
        self::assertSelectorNotExists('input[name="contact[_token]"]');

        $this->browser->restart();
        $this->browser->request('GET', '/forms/contact?theme_preview=editorial');
        self::assertResponseIsSuccessful();
        self::assertSelectorNotExists('body[data-theme-preview]');
        self::assertSelectorNotExists('form[name="contact"] input[disabled]');
        self::assertSelectorExists('input[name="contact[_token]"]');
    }

    public function testAdminSettingsRejectStaleUpdatesAndPreviewFormsCannotSend(): void
    {
        $this->enable();
        $this->login();
        $crawler = $this->browser->request('GET', '/admin/plugins/contact-form');
        $old = $crawler->selectButton('Save settings')->form();
        $plugin = $this->plugins()->get('contact-form');
        $this->plugins()->configure('contact-form', $plugin->version, [...$plugin->settings, 'heading' => 'Latest heading']);
        $this->browser->submit($old, ['contact_settings[heading]' => 'Stale heading']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('Latest heading', $this->plugins()->settings('contact-form')['heading']);
        $this->browser->request('POST', '/admin/plugins/contact-form', ['contact_settings' => [
            ...$this->plugins()->settings('contact-form'), 'version' => (string) $this->plugins()->get('contact-form')->version,
            '_token' => 'invalid',
        ]]);
        self::assertResponseStatusCodeSame(422);
        self::assertSame('Latest heading', $this->plugins()->settings('contact-form')['heading']);
        $crawler = $this->browser->request('GET', '/admin/editor/new');
        $config = json_decode($crawler->filter('[data-editor-config]')->attr('data-editor-config'), true, flags: JSON_THROW_ON_ERROR);
        $this->browser->jsonRequest('POST', '/admin/editor/preview', [
            'title' => 'Preview', 'document' => $this->document(), 'showDate' => false,
        ], ['HTTP_X_CSRF_TOKEN' => $config['csrf']]);
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('form[name="contact"] button[disabled]');
        self::assertSelectorNotExists('input[name="contact[_token]"]');
        self::assertSame(0, $this->submissions()->count());
    }
}
