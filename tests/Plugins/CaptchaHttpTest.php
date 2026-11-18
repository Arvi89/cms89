<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use App\Blog\Application\Comments\CommentQueries;
use App\Blog\Application\Comments\ManageCommentSettings;
use App\Blog\Contracts\Event\CommentSubmitted;
use App\Blog\Contracts\PostEditor;
use App\Identity\Application\ManageUsers;
use App\Plugins\Contracts\PluginManager;
use App\Tests\Support\TestDatabase;
use Cms89\Captcha\Application\CaptchaSecret;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\DomCrawler\Crawler;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;

final class CaptchaHttpTest extends WebTestCase
{
    private const SITE = 'saved-public-widget-key';
    private const SECRET = 'private-captcha-secret-123456';

    private KernelBrowser $browser;
    private CaptchaMemorySecret $secret;
    private MockHttpClient $http;
    private array $reply;
    private int $replyStatus = 200;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->disableReboot();
        $this->browser->setServerParameter('REMOTE_ADDR', '2001:db8::'.bin2hex(random_bytes(2)));
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $this->secret = new CaptchaMemorySecret();
        $this->reply = ['success' => true, 'hostname' => 'example.test', 'action' => 'blog_comment'];
        $this->http = new MockHttpClient(fn () => new MockResponse(json_encode($this->reply, JSON_THROW_ON_ERROR), ['http_code' => $this->replyStatus]));
        self::getContainer()->set(CaptchaSecret::class, $this->secret);
        self::getContainer()->set('cms89.captcha.http_client', $this->http);
        $users = self::getContainer()->get(ManageUsers::class);
        $users->create('admin@example.test', 'test-password-123', 'admin');
        $users->create('reader@example.test', 'test-password-123', 'user');
        $posts = self::getContainer()->get(PostEditor::class);
        $post = $posts->save(bin2hex(random_bytes(16)), 0, 'CAPTCHA story', 'captcha-story', [
            'version' => 1, 'type' => 'doc', 'content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'A story.']]]],
        ]);
        $posts->publish($post->id, $post->version);
        self::getContainer()->get(ManageCommentSettings::class)->configure(true, 0, [
            'cooldownSeconds' => 0, 'minuteLimit' => 60, 'hourlyLimit' => 3000, 'ipMinuteLimit' => 3000, 'ipHourlyLimit' => 5000,
        ]);
    }

    private function login(string $email = 'reader@example.test'): void
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => $email, '_password' => 'test-password-123']);
        self::assertResponseRedirects();
    }

    private function configure(bool $enable = true): void
    {
        $this->secret->value = self::SECRET;
        $plugins = self::getContainer()->get(PluginManager::class);
        $plugin = $plugins->configure('captcha', 0, ['siteKey' => self::SITE, 'hostnames' => ['example.test'], 'secretConfigured' => true]);
        if ($enable) {
            $plugins->enable('captcha', $plugin->version);
        }
    }

    private function postForm(): Crawler
    {
        $crawler = $this->browser->request('GET', '/blog/captcha-story');
        self::assertResponseIsSuccessful();

        return $crawler;
    }

    private function submit(string $body, string $token = 'valid-token'): void
    {
        $crawler = $this->postForm();
        $this->browser->submit($crawler->selectButton('Submit comment')->form(), ['comment[body]' => $body, 'comment[captcha]' => $token]);
    }

    private function pending(): array
    {
        return self::getContainer()->get(CommentQueries::class)->moderation('pending')->items;
    }

    public function testOnlyAdministratorsCanConfigureOrTestAndCsrfCannotBeBypassed(): void
    {
        $this->browser->request('GET', '/admin/plugins/captcha');
        self::assertResponseRedirects('http://localhost/login');
        $this->login();
        foreach (['/admin/plugins/captcha', '/admin/plugins/captcha/test'] as $url) {
            $this->browser->request('GET', $url);
            self::assertResponseStatusCodeSame(403);
        }
        $this->login('admin@example.test');
        $this->browser->request('POST', '/admin/plugins/captcha', [
            'settings' => ['siteKey' => self::SITE, 'hostnames' => 'example.test', 'secret' => self::SECRET, 'version' => '0', '_token' => 'invalid'],
        ]);
        self::assertResponseStatusCodeSame(422);
        self::assertNull($this->secret->value);
        self::assertSame(0, self::getContainer()->get(PluginManager::class)->get('captcha')->version);
        self::assertSame(0, $this->http->getRequestsCount());
    }

    public function testSettingsKeepTheSecretOutOfHtmlDatabaseAndProfilerAndRejectStaleWrites(): void
    {
        $this->login('admin@example.test');
        $crawler = $this->browser->request('GET', '/admin/plugins/captcha');
        self::assertSelectorTextContains('[role="status"]', 'Setup needed');
        self::assertSelectorNotExists('script[src*="challenges.cloudflare.com"]');
        $old = $crawler->selectButton('Save CAPTCHA settings')->form();
        $this->browser->enableProfiler();
        $this->browser->submit($old, [
            'settings[siteKey]' => self::SITE, 'settings[hostnames]' => "EXAMPLE.test\nwww.example.test",
            'settings[secret]' => self::SECRET,
        ]);
        self::assertResponseRedirects('/admin/plugins/captcha', 303);
        self::assertEmpty($this->browser->getProfile());
        $plugin = self::getContainer()->get(PluginManager::class)->get('captcha');
        self::assertFalse($plugin->enabled);
        self::assertTrue($plugin->compatible);
        self::assertTrue($plugin->settings['secretConfigured']);
        self::assertStringNotContainsString(self::SECRET, json_encode($plugin->settings));
        self::assertSame(self::SECRET, $this->secret->value);
        $crawler = $this->browser->followRedirect();
        self::assertInputValueSame('settings[secret]', '');
        self::assertStringNotContainsString(self::SECRET, $this->browser->getResponse()->getContent());
        $this->browser->submit($old, ['settings[siteKey]' => 'different-public-key', 'settings[secret]' => 'replacement-secret-456789']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame(self::SECRET, $this->secret->value);
        self::assertSame(self::SITE, self::getContainer()->get(PluginManager::class)->settings('captcha')['siteKey']);
    }

    public function testConfiguredPluginRendersBeforeSubmitAndChecksTheServerBeforeSaving(): void
    {
        $this->configure();
        $this->login();
        $crawler = $this->postForm();
        self::assertSelectorExists('[data-cms89-captcha] [data-captcha-widget][data-site-key="'.self::SITE.'"]');
        $html = $this->browser->getResponse()->getContent();
        self::assertLessThan(strpos($html, '>Submit comment</button>'), strpos($html, 'data-cms89-captcha'));
        self::assertSelectorExists('script[type="module"][src^="/bundles/cms89captcha/turnstile.js"]');
        self::assertStringNotContainsString(self::SECRET, $html);
        $this->browser->submit($crawler->selectButton('Submit comment')->form(), ['comment[body]' => 'A verified comment.', 'comment[captcha]' => 'valid-token']);
        self::assertResponseRedirects('/blog/captcha-story#comments', 303);
        self::assertCount(1, $this->pending());
        self::assertSame(1, $this->http->getRequestsCount());
    }

    public function testMissingExpiredAndUnavailableVerificationPreserveTheDraftAndNeverPersistIt(): void
    {
        $this->configure();
        $this->login();
        $this->submit('An empty challenge keeps this.', '');
        self::assertResponseStatusCodeSame(422);
        self::assertSame(0, $this->http->getRequestsCount());
        self::assertSelectorTextContains('textarea[name="comment[body]"]', 'An empty challenge keeps this.');
        $this->reply = ['success' => false, 'error-codes' => ['timeout-or-duplicate']];
        $this->submit('An expired challenge keeps this.', 'spent-token');
        self::assertResponseStatusCodeSame(422);
        self::assertSelectorTextContains('#comments [role="alert"]', 'failed or expired');
        self::assertInputValueSame('comment[captcha]', '');
        $this->replyStatus = 503;
        $this->submit('An outage keeps this.');
        self::assertResponseStatusCodeSame(422);
        self::assertSelectorTextContains('#comments [role="alert"]', 'temporarily unavailable');
        self::assertSelectorTextContains('textarea[name="comment[body]"]', 'An outage keeps this.');
        self::assertCount(0, $this->pending());
    }

    public function testCoreLimitsAndDuplicateChecksRejectBeforeAnyExtraProviderOrSubmissionEvent(): void
    {
        $this->configure();
        $this->login();
        $events = new \stdClass();
        $events->count = 0;
        self::getContainer()->get('event_dispatcher')->addListener(CommentSubmitted::class, static function () use ($events): void { ++$events->count; });
        $settings = self::getContainer()->get(ManageCommentSettings::class);
        $settings->configure(true, $settings->get()->version, ['minuteLimit' => 1]);
        $this->submit('The original comment.');
        self::assertResponseRedirects();
        self::assertSame(1, $this->http->getRequestsCount());
        self::assertSame(1, $events->count);
        $this->submit('The original comment.');
        self::assertResponseStatusCodeSame(429);
        self::assertSame(1, $this->http->getRequestsCount());
        self::assertSame(1, $events->count);
        self::assertGreaterThan(60, (int) $this->browser->getResponse()->headers->get('Retry-After'), 'Duplicate rejection reports its actual longer window.');
        $this->submit('The account quota rejects this.');
        self::assertResponseStatusCodeSame(429);
        self::assertSame(1, $this->http->getRequestsCount());
        self::assertSame(1, $events->count);
        self::assertCount(1, $this->pending());
    }

    public function testDisablingPreservesSettingsAndAcceptsAnAlreadyOpenProtectedFormWithoutProviderCalls(): void
    {
        $this->configure();
        $this->login();
        $old = $this->postForm()->selectButton('Submit comment')->form();
        $plugins = self::getContainer()->get(PluginManager::class);
        $before = $plugins->get('captcha');
        $plugins->disable('captcha', $before->version);
        $this->browser->submit($old, ['comment[body]' => 'Submitted from a stale protected form.', 'comment[captcha]' => 'obsolete-token']);
        self::assertResponseRedirects('/blog/captcha-story#comments', 303);
        self::assertSame(0, $this->http->getRequestsCount());
        self::assertCount(1, $this->pending());
        self::assertSame($before->settings, $plugins->settings('captcha'));
        self::assertSame(self::SECRET, $this->secret->value);
        $this->postForm();
        self::assertSelectorNotExists('[data-cms89-captcha], script[src*="cms89captcha"]');
    }

    public function testLostSecretWhileEnabledFailsClosedInsteadOfSilentlyDisablingVerification(): void
    {
        $this->configure();
        $this->secret->value = null;
        $this->login();
        $this->postForm();
        self::assertSelectorExists('[data-cms89-captcha][data-unavailable="true"]');
        self::assertSelectorNotExists('script[src*="cms89captcha"]');
        $this->submit('Do not bypass unavailable verification.');
        self::assertResponseStatusCodeSame(422);
        self::assertSelectorTextContains('#comments [role="alert"]', 'temporarily unavailable');
        self::assertCount(0, $this->pending());
        self::assertSame(0, $this->http->getRequestsCount());
    }

    public function testSavedConfigurationCanBeTestedWhileDisabledWithoutCreatingAComment(): void
    {
        $this->configure(false);
        $this->login('admin@example.test');
        $crawler = $this->browser->request('GET', '/admin/plugins/captcha/test');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('[data-cms89-captcha]');
        self::assertSelectorTextContains('.settings-panel', 'works while the plugin is disabled');
        $this->browser->submit($crawler->selectButton('Test saved configuration')->form(), ['captcha_test[captcha]' => 'valid-test-token']);
        self::assertResponseRedirects('/admin/plugins/captcha/test', 303);
        $this->browser->followRedirect();
        self::assertSelectorTextContains('[role="status"]', 'CAPTCHA test passed');
        self::assertFalse(self::getContainer()->get(PluginManager::class)->isEnabled('captcha'));
        self::assertCount(0, $this->pending());
        self::assertSame(1, $this->http->getRequestsCount());
        $this->reply = ['success' => false];
        $crawler = $this->browser->getCrawler();
        $this->browser->submit($crawler->selectButton('Test saved configuration')->form(), ['captcha_test[captcha]' => 'rejected-test-token']);
        self::assertResponseStatusCodeSame(422);
        self::assertSelectorTextContains('[role="alert"]', 'failed or expired');
    }

    public function testSecretOnlyRotationAndRemovalInvalidateOldSettingsAndTestForms(): void
    {
        $this->configure(false);
        $this->login('admin@example.test');
        $plugins = self::getContainer()->get(PluginManager::class);
        $before = $plugins->get('captcha');
        self::assertSame(0, $before->settings['secretVersion']);
        $oldSettings = $this->browser->request('GET', '/admin/plugins/captcha')->selectButton('Save CAPTCHA settings')->form();
        $oldTest = $this->browser->request('GET', '/admin/plugins/captcha/test')->selectButton('Test saved configuration')->form();

        $replacement = 'rotated-captcha-secret-456789';
        $this->browser->submit($oldSettings, ['settings[secret]' => $replacement]);
        self::assertResponseRedirects('/admin/plugins/captcha', 303);
        $rotated = $plugins->get('captcha');
        self::assertSame($before->version + 1, $rotated->version);
        self::assertSame(1, $rotated->settings['secretVersion']);
        self::assertSame($before->settings['siteKey'], $rotated->settings['siteKey']);
        self::assertSame($before->settings['hostnames'], $rotated->settings['hostnames']);
        self::assertSame($replacement, $this->secret->value);
        self::assertStringNotContainsString($replacement, json_encode($rotated->settings));

        $this->browser->submit($oldSettings, ['settings[secret]' => 'stale-overwrite-secret-987654']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame($replacement, $this->secret->value);
        self::assertSame($rotated->version, $plugins->get('captcha')->version);
        $this->browser->submit($oldTest, ['captcha_test[captcha]' => 'token-for-the-old-secret']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame(0, $this->http->getRequestsCount());

        $freshSettings = $this->browser->request('GET', '/admin/plugins/captcha')->selectButton('Save CAPTCHA settings')->form();
        $testBeforeRemoval = $this->browser->request('GET', '/admin/plugins/captcha/test')->selectButton('Test saved configuration')->form();
        $this->browser->submit($freshSettings, ['settings[removeSecret]' => true]);
        self::assertResponseRedirects('/admin/plugins/captcha', 303);
        $removed = $plugins->get('captcha');
        self::assertSame($rotated->version + 1, $removed->version);
        self::assertSame(2, $removed->settings['secretVersion']);
        self::assertFalse($removed->settings['secretConfigured']);
        self::assertNull($this->secret->value);
        $this->browser->submit($testBeforeRemoval, ['captcha_test[captcha]' => 'token-before-removal']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame(0, $this->http->getRequestsCount());
        self::assertCount(0, $this->pending());
    }

    public function testConfigurationTestRejectsInvalidCsrfAndStaleVersionBeforeProviderCall(): void
    {
        $this->configure(false);
        $this->login('admin@example.test');
        $crawler = $this->browser->request('GET', '/admin/plugins/captcha/test');
        $old = $crawler->selectButton('Test saved configuration')->form();
        $this->browser->request('POST', '/admin/plugins/captcha/test', ['captcha_test' => ['captcha' => 'token', 'version' => '1', '_token' => 'invalid']]);
        self::assertResponseStatusCodeSame(422);
        self::assertSame(0, $this->http->getRequestsCount());
        $plugins = self::getContainer()->get(PluginManager::class);
        $current = $plugins->get('captcha');
        $plugins->configure('captcha', $current->version, [...$current->settings, 'hostnames' => ['example.test', 'other.test']]);
        $this->browser->submit($old, ['captcha_test[captcha]' => 'token']);
        self::assertResponseStatusCodeSame(409);
        self::assertSelectorTextContains('[role="alert"]', 'Settings changed');
        self::assertSame(0, $this->http->getRequestsCount());
    }
}

final class CaptchaMemorySecret implements CaptchaSecret
{
    public ?string $value = null;

    public function get(): ?string
    {
        return $this->value;
    }

    public function has(): bool
    {
        return null !== $this->value;
    }

    public function set(string $secret): void
    {
        $this->value = $secret;
    }

    public function remove(): void
    {
        $this->value = null;
    }
}
