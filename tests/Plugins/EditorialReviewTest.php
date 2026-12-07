<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use App\Tests\Support\FixtureAiAccountModels;
use App\Tests\Support\UsesIsolatedAiDatabase;
use Cms89\AiModeration\Application\ProviderCredentials;
use Cms89\Cms\Blog\Application\DeletePost;
use Cms89\Cms\Blog\Contracts\EditorPost;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Content\Application\DeletePage;
use Cms89\Cms\Content\Contracts\EditorPage;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Content\Domain\Page;
use Cms89\Cms\Identity\Domain\User;
use Cms89\Cms\Identity\Domain\UserRepository;
use Cms89\Cms\Identity\Infrastructure\Security\SecurityUser;
use Cms89\Cms\Plugins\Contracts\AiAccountModels;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Plugins\Contracts\PluginSecrets;
use Cms89\Cms\Plugins\Domain\PluginState;
use Doctrine\DBAL\DriverManager;
use Doctrine\ORM\EntityManager;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

final class EditorialReviewTest extends WebTestCase
{
    use UsesIsolatedAiDatabase;

    private const KEY = 'sk-test-editorial-provider-key';
    private const FINDING = ['quote' => 'soon', 'reason' => 'The date is unclear.', 'suggestion' => 'Give an opening date.'];

    private KernelBrowser $browser;
    private MockHttpClient $http;
    private array $calls = [];
    private array $keys = [];

    protected function setUp(): void
    {
        $this->useIsolatedAiDatabase();
        $this->browser = self::createClient();
        $this->browser->disableReboot();
        $this->createIsolatedAiSchema(self::getContainer()->get(EntityManagerInterface::class));
        $secrets = $this->createStub(PluginSecrets::class);
        $secrets->method('has')->willReturnCallback(fn (string $plugin, string $name): bool => isset($this->keys[$plugin][$name]));
        $secrets->method('get')->willReturnCallback(fn (string $plugin, string $name): ?string => $this->keys[$plugin][$name] ?? null);
        $secrets->method('set')->willReturnCallback(function (string $plugin, string $name, ?string $value): void {
            $this->keys[$plugin][$name] = $value;
        });
        self::getContainer()->set(PluginSecrets::class, $secrets);
        self::getContainer()->set(ProviderCredentials::class, $this->createStub(ProviderCredentials::class));
        self::getContainer()->set(AiAccountModels::class, new FixtureAiAccountModels());
        $this->http = new MockHttpClient(function (string $method, string $url, array $options): MockResponse {
            $this->calls[] = json_decode($options['body'], true, flags: JSON_THROW_ON_ERROR);

            return $this->providerReply([self::FINDING]);
        });
        self::getContainer()->set('cms89.editorial_review.http_client', $this->http);
    }

    public static function contentTypes(): iterable
    {
        yield 'page' => ['page'];
        yield 'post' => ['post'];
    }

    #[DataProvider('contentTypes')]
    public function testReviewIsOptInPersistsItsVersionAndFollowsThePluginSwitch(string $type): void
    {
        $this->login('editor');
        $draft = $this->save($type);
        $url = $this->url('admin_editorial_review', ['type' => $type, 'id' => $draft->id]);
        self::assertNull($this->editor($type, $draft->id)['reviewUrl']);
        $this->browser->request('GET', $url);
        self::assertResponseStatusCodeSame(404);

        $this->enable();
        $editor = $this->editor($type, $draft->id);
        self::assertSame($url, $editor['reviewUrl']);
        $this->browser->request('GET', $url);
        self::assertResponseIsSuccessful();
        self::assertNull($this->json()['review']);
        $this->postVersion($url, $draft->version, 'invalid');
        self::assertResponseStatusCodeSame(403);
        $this->postVersion($url, $draft->version + 1, $editor['csrf']);
        self::assertResponseStatusCodeSame(409);
        self::assertSame([], $this->calls);

        $this->postVersion($url, $draft->version, $editor['csrf']);
        self::assertResponseIsSuccessful();
        $feedback = ['version' => $draft->version, 'findings' => [self::FINDING]];
        self::assertEquals($feedback, $this->json()['review']);
        $this->postVersion($url, $draft->version, $editor['csrf']);
        self::assertResponseIsSuccessful();
        self::assertEquals($feedback, $this->json()['review']);
        self::assertCount(1, $this->calls);

        $sent = json_encode($this->calls[0], JSON_THROW_ON_ERROR);
        foreach (['Library news', 'We open soon.', 'Visitor information'] as $passage) {
            self::assertStringContainsString($passage, $sent);
        }
        if ('post' === $type) {
            self::assertStringContainsString('A neighbourhood update.', $sent);
        }
        foreach (['internal-link-token', $draft->id, 'editor@example.test', self::KEY] as $privateValue) {
            self::assertStringNotContainsString($privateValue, $sent);
        }

        $next = $this->save($type, $draft, 'We open on Friday.');
        self::assertGreaterThan($draft->version, $next->version);
        $this->browser->request('GET', $url);
        self::assertResponseIsSuccessful();
        self::assertEquals($feedback, $this->json()['review'], 'Older feedback must keep the version that was sent for review.');
        $this->postVersion($url, $draft->version, $editor['csrf']);
        self::assertResponseStatusCodeSame(409);
        $plugins = self::getContainer()->get(PluginManager::class);
        $plugins->disable('editorial-review', $plugins->get('editorial-review')->version);
        self::assertNull($this->editor($type, $draft->id)['reviewUrl']);
        $this->postVersion($url, $next->version, $editor['csrf']);
        self::assertResponseStatusCodeSame(404);
        $this->enable();
        $this->browser->request('GET', $url);
        self::assertResponseIsSuccessful();
        self::assertEquals($feedback, $this->json()['review']);
        self::assertCount(1, $this->calls);

        $plugins->disable('editorial-review', $plugins->get('editorial-review')->version);
        (self::getContainer()->get('page' === $type ? DeletePage::class : DeletePost::class))($draft->id, $next->version);
        $payload = ['version' => 0, 'title' => $draft->title, 'slug' => $draft->slug, 'document' => $draft->document];
        if ($draft instanceof EditorPost) {
            $payload['excerpt'] = $draft->excerpt;
        }
        $this->browser->jsonRequest('PUT', $editor['saveUrl'], $payload, ['HTTP_X_CSRF_TOKEN' => $editor['csrf']]);
        self::assertResponseIsSuccessful();
        self::assertSame($draft->version, $this->json()['version']);
        $this->enable();
        $this->browser->request('GET', $url);
        self::assertResponseIsSuccessful();
        self::assertNull($this->json()['review'], 'Recreating a deleted draft must not restore its old feedback.');
    }

    public function testProviderFailureAndInventedQuotesLeavePublicationAvailable(): void
    {
        $this->login('editor');
        $this->enable();
        $page = $this->save('page');
        $editor = $this->editor('page', $page->id);
        $this->http->setResponseFactory([
            new MockResponse(json_encode(['error' => ['message' => 'Diagnostic '.self::KEY]], JSON_THROW_ON_ERROR), ['http_code' => 401]),
            $this->providerReply([['quote' => 'Invented quote', 'reason' => 'This was unclear.', 'suggestion' => 'Rewrite it.']]),
        ]);
        for ($attempt = 0; $attempt < 2; ++$attempt) {
            $this->postVersion($editor['reviewUrl'], $page->version, $editor['csrf']);
            self::assertResponseStatusCodeSame(503);
            self::assertStringNotContainsString(self::KEY, (string) $this->browser->getResponse()->getContent());
            $this->browser->request('GET', $editor['reviewUrl']);
            self::assertResponseIsSuccessful();
            self::assertNull($this->json()['review']);
        }
        unset($this->keys['editorial-review']['OPENAI_KEY']);
        $this->postVersion($editor['reviewUrl'], $page->version, $editor['csrf']);
        self::assertResponseStatusCodeSame(503);
        self::assertStringContainsString('save an API key', $this->json()['message']);

        $this->browser->jsonRequest('POST', $editor['publicationUrl'], ['action' => 'schedule', 'version' => $page->version, 'at' => (new \DateTimeImmutable('+1 day'))->format('Y-m-d\TH:i')], ['HTTP_X_CSRF_TOKEN' => $editor['csrf']]);
        self::assertResponseIsSuccessful();
        $revision = $this->json()['schedule']['revision'];
        $this->browser->jsonRequest('POST', $editor['publishUrl'], [
            'version' => $page->version, 'scheduleRevision' => $revision,
        ], ['HTTP_X_CSRF_TOKEN' => $editor['csrf']]);
        self::assertResponseIsSuccessful();
        self::assertSame('published', $this->json()['status']);
    }

    public function testEditingAndDisablingDuringAReviewCannotAttachTheFeedbackToANewerVersion(): void
    {
        $this->login('editor');
        $this->enable();
        $page = $this->save('page');
        $editor = $this->editor('page', $page->id);
        $em = self::getContainer()->get(EntityManagerInterface::class);
        $writer = new EntityManager(DriverManager::getConnection($em->getConnection()->getParams()), $em->getConfiguration());
        $next = $writer->find(Page::class, $page->id);
        $plugin = $writer->find(PluginState::class, 'editorial-review');
        self::assertNotNull($next);
        self::assertNotNull($plugin);
        $transactionActive = $sessionActive = null;
        $this->http->setResponseFactory(function () use ($writer, $next, &$transactionActive, &$sessionActive): MockResponse {
            $transactionActive = self::getContainer()->get(EntityManagerInterface::class)->getConnection()->isTransactionActive();
            $sessionActive = self::getContainer()->get(RequestStack::class)->getSession()->isStarted();
            $next->revise('Library news', 'library-news', 'We open on Friday.');
            $writer->flush();

            return $this->providerReply([self::FINDING]);
        });
        $this->postVersion($editor['reviewUrl'], $page->version, $editor['csrf']);
        self::assertResponseStatusCodeSame(409);
        self::assertTrue($this->json()['draftChanged']);
        self::assertFalse($transactionActive);
        self::assertFalse($sessionActive);
        self::assertGreaterThan($page->version, $next->getVersion());

        $this->http->setResponseFactory(function () use ($writer, $plugin): MockResponse {
            $plugin->setEnabled(false);
            $writer->flush();

            return $this->providerReply([]);
        });
        $this->postVersion($editor['reviewUrl'], $next->getVersion(), $editor['csrf']);
        self::assertResponseStatusCodeSame(404);
        $this->enable();
        $this->browser->request('GET', $editor['reviewUrl']);
        self::assertResponseIsSuccessful();
        self::assertNull($this->json()['review']);
    }

    public function testOnlyEditorsCanReadOrRunReviewsAndOnlyAdministratorsCanConfigureTheProvider(): void
    {
        $page = $this->save('page');
        $url = $this->url('admin_editorial_review', ['type' => 'page', 'id' => $page->id]);
        $this->browser->request('GET', $url);
        self::assertResponseRedirects();
        $this->login('user');
        $this->browser->request('GET', $url);
        self::assertResponseStatusCodeSame(403);
        $this->postVersion($url, $page->version, 'invalid');
        self::assertResponseStatusCodeSame(403);
        // The plugin has no settings page of its own: it uses the shared provider in AI settings.
        $this->login('editor');
        $this->browser->request('GET', '/admin/ai');
        self::assertResponseStatusCodeSame(403);
        $this->login('admin');
        $this->browser->request('GET', '/admin/plugins/editorial-review');
        self::assertResponseStatusCodeSame(404);
        $this->browser->request('GET', '/admin/ai');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('a[href="/admin/ai/keys"]');
        self::assertSelectorExists('[data-ai-usage="editorial-review"]');
        self::assertSelectorNotExists('[data-ai-usage="editorial-review"] a');
        self::assertSame([], $this->calls);
    }

    public function testChangingSharedModelsRefreshesTheSavedReviewAndPausingStopsExecution(): void
    {
        $this->login('editor');
        $this->enable();
        $page = $this->save('page');
        $editor = $this->editor('page', $page->id);
        $this->postVersion($editor['reviewUrl'], $page->version, $editor['csrf']);
        self::assertResponseIsSuccessful();
        self::assertSame('gpt-4o-mini', $this->calls[0]['model']);

        $plugins = self::getContainer()->get(PluginManager::class);
        $shared = $plugins->get('ai-moderation');
        $shared = $plugins->configure('ai-moderation', $shared->version, [...$shared->settings, 'rules' => 'A new comment rule.']);
        $this->postVersion($editor['reviewUrl'], $page->version, $editor['csrf']);
        self::assertResponseIsSuccessful();
        self::assertCount(1, $this->calls, 'Changing the comment policy does not invalidate editorial feedback.');

        $shared = $plugins->configure('ai-moderation', $shared->version, [...$shared->settings, 'model' => 'gpt-4o', 'sharedConfigured' => true]);
        $this->postVersion($editor['reviewUrl'], $page->version, $editor['csrf']);
        self::assertResponseIsSuccessful();
        self::assertSame('gpt-4o', $this->calls[1]['model']);

        $plugins->configure('ai-moderation', $shared->version, [...$shared->settings, 'aiEnabled' => false]);
        $this->postVersion($editor['reviewUrl'], $page->version, $editor['csrf']);
        self::assertResponseStatusCodeSame(503);
        self::assertCount(2, $this->calls);
    }

    private function login(string $role): void
    {
        $user = new User($role.'@example.test', 'unused-hash', $role);
        self::getContainer()->get(UserRepository::class)->save($user);
        $this->browser->loginUser(new SecurityUser($user));
    }

    private function enable(): void
    {
        $this->keys['editorial-review']['OPENAI_KEY'] = self::KEY;
        $plugins = self::getContainer()->get(PluginManager::class);
        $plugins->enable('editorial-review', $plugins->get('editorial-review')->version);
    }

    private function save(string $type, EditorPage|EditorPost|null $previous = null, string $body = 'We open soon.'): EditorPage|EditorPost
    {
        $doc = ['version' => 1, 'type' => 'doc', 'content' => [
            ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $body]]],
            ['type' => 'button', 'attrs' => ['href' => '/internal-link-token', 'label' => 'Visitor information']],
        ]];
        $id = $previous->id ?? bin2hex(random_bytes(16));
        $version = $previous->version ?? 0;

        return 'page' === $type
            ? self::getContainer()->get(PageEditor::class)->save($id, $version, 'Library news', 'library-news', $doc)
            : self::getContainer()->get(PostEditor::class)->save($id, $version, 'Library news', 'library-news', $doc, excerpt: 'A neighbourhood update.');
    }

    private function url(string $route, array $parameters = []): string
    {
        return self::getContainer()->get(UrlGeneratorInterface::class)->generate($route, $parameters);
    }

    private function editor(string $type, string $id): array
    {
        $crawler = $this->browser->request('GET', $this->url('page' === $type ? 'admin_editor_edit' : 'admin_post_editor_edit', ['id' => $id]));
        self::assertResponseIsSuccessful();

        return json_decode($crawler->filter('[data-editor-config]')->attr('data-editor-config'), true, flags: JSON_THROW_ON_ERROR);
    }

    private function postVersion(string $url, int $version, string $csrf): void
    {
        $this->browser->jsonRequest('POST', $url, ['version' => $version], ['HTTP_X_CSRF_TOKEN' => $csrf]);
    }

    private function json(): array
    {
        return json_decode((string) $this->browser->getResponse()->getContent(), true, flags: JSON_THROW_ON_ERROR);
    }

    private function providerReply(array $findings): MockResponse
    {
        $text = json_encode(['findings' => $findings], JSON_THROW_ON_ERROR);
        $reply = [
            'id' => 'resp_test', 'object' => 'response', 'status' => 'completed',
            'output' => [['id' => 'msg_test', 'type' => 'message', 'role' => 'assistant', 'status' => 'completed', 'content' => [['type' => 'output_text', 'text' => $text, 'annotations' => []]]]],
            'usage' => ['input_tokens' => 10, 'output_tokens' => 20, 'total_tokens' => 30],
        ];

        return new MockResponse(json_encode($reply, JSON_THROW_ON_ERROR), ['response_headers' => ['content-type: application/json']]);
    }
}
