<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use App\Tests\Support\FixtureAiAccountModels;
use App\Tests\Support\UsesIsolatedAiDatabase;
use Cms89\AiModeration\Application\AssessmentResult;
use Cms89\AiModeration\Application\CommentClassifier;
use Cms89\AiModeration\Application\ProviderCredentials;
use Cms89\AiModeration\Application\ReviewComments;
use Cms89\AiModeration\Domain\Assessment;
use Cms89\AiModeration\Domain\AssessmentRepository;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Comments\Application\SubmitComment;
use Cms89\Cms\Comments\Contracts\CommentModeration;
use Cms89\Cms\Identity\Application\ManageUsers;
use Cms89\Cms\Plugins\Contracts\AiAccountModels;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Plugins\Contracts\PluginSecrets;
use Cms89\Cms\Plugins\Contracts\SharedAiSettings;
use Cms89\Cms\Plugins\Contracts\SharedAiSettingsChanged;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class AiModerationHttpTest extends WebTestCase
{
    use UsesIsolatedAiDatabase;

    private KernelBrowser $browser;
    private ProviderCredentials $credentials;
    private array $keys = [];
    private bool $credentialsUnreadable = false;
    private ?\Closure $afterKeyWrite = null;
    private array $classifierCalls = [];
    private bool $classifierFails = false;
    private string $readerId;

    protected function setUp(): void
    {
        $this->useIsolatedAiDatabase();
        $this->browser = self::createClient();
        $this->browser->disableReboot();
        $this->browser->setServerParameter('REMOTE_ADDR', '2001:db8::'.bin2hex(random_bytes(2)));
        $this->createIsolatedAiSchema(self::getContainer()->get(EntityManagerInterface::class));
        $this->credentials = $this->createStub(ProviderCredentials::class);
        $this->credentials->method('get')->willReturnCallback(fn (string $provider): ?string => $this->credentialsUnreadable ? null : ($this->keys[$provider] ?? null));
        $this->credentials->method('has')->willReturnCallback(fn (string $provider): bool => isset($this->keys[$provider]));
        $this->credentials->method('remove')->willReturnCallback(function (string $provider): void {
            unset($this->keys[$provider]);
        });
        $this->credentials->method('set')->willReturnCallback(function (string $provider, string $key): void {
            $this->keys[$provider] = $key;
            $callback = $this->afterKeyWrite;
            $this->afterKeyWrite = null;
            $callback?->__invoke();
        });
        $classifier = $this->createStub(CommentClassifier::class);
        $classifier->method('classify')->willReturnCallback(function (string $provider, string $model, string $apiKey, string $rules, string $body): AssessmentResult {
            $this->classifierCalls[] = ['provider' => $provider, 'model' => $model, 'key' => $apiKey, 'rules' => $rules, 'body' => $body];
            if ($this->classifierFails) {
                throw new \RuntimeException('A provider diagnostic containing '.$apiKey);
            }

            return new AssessmentResult(false, [], 'No concerns in the sample.');
        });
        self::getContainer()->set(AiAccountModels::class, new FixtureAiAccountModels());
        self::getContainer()->set(ProviderCredentials::class, $this->credentials);
        self::getContainer()->set(PluginSecrets::class, $this->createStub(PluginSecrets::class));
        self::getContainer()->set(CommentClassifier::class, $classifier);
        $users = self::getContainer()->get(ManageUsers::class);
        $users->create('ai-admin@example.test', 'test-password-123', 'admin');
        $users->create('ai-editor@example.test', 'test-password-123', 'editor');
        $this->readerId = $users->create('ai-reader@example.test', 'test-password-123', 'user', 'Member', 'ai-reader')->id;
    }

    public function testOnlyAdministratorsCanReadOrChangeProviderSettingsAndReviews(): void
    {
        $this->browser->request('GET', '/admin/plugins/ai-moderation');
        self::assertResponseRedirects('http://localhost/login');
        foreach (['reader', 'editor'] as $account) {
            $this->browser->restart();
            $this->login($account);
            foreach (['/admin/plugins/ai-moderation', '/admin/plugins/ai-moderation/reviews'] as $url) {
                $this->browser->request('GET', $url);
                self::assertResponseStatusCodeSame(403);
            }
            foreach (['/admin/plugins/ai-moderation', '/admin/plugins/ai-moderation/reviews/'.str_repeat('f', 32).'/dismiss'] as $url) {
                $this->browser->request('POST', $url);
                self::assertResponseStatusCodeSame(403);
            }
            $this->browser->request('POST', '/admin/plugins/ai-moderation/test');
            self::assertResponseStatusCodeSame(403);
        }
    }

    public function testProcessingModeCanBeChangedAndInvalidModesKeepTheSavedConfiguration(): void
    {
        $this->login();
        $this->browser->request('GET', '/admin/plugins/ai-moderation');
        self::assertSelectorExists('select[name="ai_settings[processing]"] option[value="request"][selected]');
        $this->browser->submitForm('Save AI settings', ['ai_settings[processing]' => 'background']);
        self::assertSame('background', $this->plugins()->get('ai-moderation')->settings['processing']);
        $this->browser->request('GET', '/admin/plugins/ai-moderation');
        $this->browser->submitForm('Save AI settings', ['ai_settings[processing]' => 'request']);
        self::assertResponseRedirects('/admin/plugins/ai-moderation', 303);
        self::assertSame('request', $this->plugins()->get('ai-moderation')->settings['processing']);
        $this->browser->followRedirect();
        self::assertSelectorExists('select[name="ai_settings[processing]"] option[value="request"][selected]');
        self::assertSelectorTextContains('body', 'No worker or scheduled task is needed.');
        $form = $this->browser->getCrawler()->selectButton('Save AI settings')->form();
        $values = $form->getPhpValues();
        $values['ai_settings']['processing'] = 'unknown';
        $this->browser->request('POST', '/admin/plugins/ai-moderation', $values);
        self::assertResponseStatusCodeSame(422);
        self::assertSame('request', $this->plugins()->get('ai-moderation')->settings['processing']);

        $this->browser->request('GET', '/admin/plugins/ai-moderation');
        $this->browser->submitForm('Save AI settings', ['ai_settings[processing]' => 'background']);
        self::assertResponseRedirects('/admin/plugins/ai-moderation', 303);
        self::assertSame('background', $this->plugins()->get('ai-moderation')->settings['processing']);
    }

    public function testAllProvidersSaveMaskedKeysAndTestOnlyASavedPublicSample(): void
    {
        $this->login();
        foreach (['openai' => 'gpt-4o-mini', 'anthropic' => 'claude-haiku-4-5', 'mistral' => 'mistral-small-latest'] as $provider => $model) {
            $key = 'test-secret-'.$provider.'-'.str_repeat('a', 24);
            $this->browser->request('GET', '/admin/ai/keys');
            $this->browser->enableProfiler();
            $this->browser->submitForm('Update shared key', ['form[provider]' => $provider, 'form[key]' => $key]);
            self::assertResponseRedirects('/admin/ai/keys', 303);
            self::assertFalse((bool) $this->browser->getProfile());
            self::assertFalse($this->browser->getResponse()->headers->has('X-Debug-Token'));
            self::assertSame($key, $this->credentials->get($provider));

            $this->browser->request('GET', '/admin/ai/keys?provider='.$provider.'&refresh=1');
            $this->browser->submitForm('Save shared AI settings', ['ai_provider_settings[provider]' => $provider, 'ai_provider_settings[model]' => $model]);
            self::assertResponseRedirects('/admin/ai/keys', 303);
            $plugin = $this->plugins()->get('ai-moderation');
            self::assertSame($provider, $plugin->settings['provider']);
            self::assertSame($model, $plugin->settings['model']);
            self::assertStringNotContainsString($key, json_encode($plugin->settings, JSON_THROW_ON_ERROR));
            $this->browser->followRedirect();
            self::assertInputValueSame('form[key]', '');
            self::assertSelectorExists('select[name="ai_provider_settings[model]"] option[selected][value="'.$model.'"]');
            self::assertSelectorExists('form[action="/admin/plugins/ai-moderation/test"] button:not([disabled])');
            self::assertStringNotContainsString($key, (string) $this->browser->getResponse()->getContent());

            $this->browser->submitForm('Test saved connection');
            self::assertResponseRedirects('/admin/ai/keys', 303);
            $this->browser->followRedirect();
            self::assertSelectorTextContains('.notice[role="status"]', 'Connection successful');
        }
        self::assertSame(['openai', 'anthropic', 'mistral'], array_column($this->classifierCalls, 'provider'));
        foreach ($this->classifierCalls as $call) {
            self::assertSame('Thank you for sharing this helpful article. I enjoyed reading it.', $call['body']);
            self::assertStringNotContainsString('ai-admin@example.test', $call['body']);
        }
        $this->classifierFails = true;
        $this->browser->enableProfiler();
        $this->browser->submitForm('Test saved connection');
        self::assertFalse((bool) $this->browser->getProfile());
        $this->browser->followRedirect();
        self::assertSelectorTextContains('[role="alert"]', 'connection test failed');
        self::assertStringNotContainsString($this->credentials->get('mistral'), (string) $this->browser->getResponse()->getContent());
    }

    public function testInvalidAndStaleSettingsCannotReplaceOrExposeKeysAndConcurrentChangesRestoreThePreviousKey(): void
    {
        $this->login();
        $original = 'test-original-key-'.str_repeat('b', 24);
        $replacement = 'test-replacement-key-'.str_repeat('c', 24);
        $this->credentials->set('openai', $original);
        $crawler = $this->browser->request('GET', '/admin/ai/keys');
        $stale = $crawler->selectButton('Update shared key')->form();
        $plugin = $this->plugins()->get('ai-moderation');
        $this->plugins()->configure('ai-moderation', $plugin->version, [...$plugin->settings, 'rules' => 'Newer saved rules.']);
        $this->browser->submit($stale, ['form[key]' => $replacement]);
        self::assertResponseStatusCodeSame(409);
        self::assertSame($original, $this->credentials->get('openai'));
        self::assertStringNotContainsString($replacement, (string) $this->browser->getResponse()->getContent());
        $current = $this->plugins()->get('ai-moderation');
        $this->browser->request('POST', '/admin/ai/keys', ['form' => [
            'provider' => 'openai', 'version' => $current->version, 'key' => $replacement, '_token' => 'invalid',
        ]]);
        self::assertResponseStatusCodeSame(422);
        self::assertSame($original, $this->credentials->get('openai'));
        self::assertStringNotContainsString($replacement, (string) $this->browser->getResponse()->getContent());

        $this->browser->request('GET', '/admin/ai/keys');
        $plugins = $this->plugins();
        $this->afterKeyWrite = static function () use ($plugins): void {
            $current = $plugins->get('ai-moderation');
            $plugins->configure('ai-moderation', $current->version, [...$current->settings, 'rules' => 'Another administrator changed the rules.']);
        };
        $this->browser->submitForm('Update shared key', ['form[key]' => $replacement]);
        self::assertResponseStatusCodeSame(409);
        self::assertSame($original, $this->credentials->get('openai'));
        self::assertSame('Another administrator changed the rules.', $this->plugins()->get('ai-moderation')->settings['rules']);

        $this->browser->request('GET', '/admin/ai/keys');
        $this->afterKeyWrite = static function () use ($replacement): never {
            throw new \DomainException('Vault diagnostic with '.$replacement);
        };
        $this->browser->submitForm('Update shared key', ['form[key]' => $replacement]);
        self::assertResponseStatusCodeSame(422);
        self::assertSelectorTextContains('.form-errors', 'Check the server secret storage and try again.');
        self::assertStringNotContainsString($replacement, (string) $this->browser->getResponse()->getContent());
        self::assertSame($original, $this->credentials->get('openai'));

        $this->browser->request('GET', '/admin/ai/keys');
        $this->browser->submitForm('Update shared key', ['form[remove]' => true]);
        self::assertResponseRedirects('/admin/ai/keys', 303);
        self::assertFalse($this->credentials->has('openai'));
        $this->browser->request('POST', '/admin/plugins/ai-moderation/test', ['connection_test' => ['version' => '1', '_token' => 'invalid']]);
        self::assertResponseStatusCodeSame(403);
        self::assertCount(0, $this->classifierCalls);
    }

    public function testTheCredentialReaderCannotSeeAKeyBeforeTheSettingsCommit(): void
    {
        $this->login();
        $this->credentials->set('openai', 'test-original-key');
        $ai = self::getContainer()->get(SharedAiSettings::class);
        $configuration = $ai->configuration();
        $this->browser->request('GET', '/admin/ai/keys');
        $readBlocked = false;
        $plugins = $this->plugins();
        $this->afterKeyWrite = static function () use ($ai, $configuration, $plugins, &$readBlocked): void {
            try {
                $ai->key('openai', $configuration);
            } catch (SharedAiSettingsChanged) {
                $readBlocked = true;
            }
            $current = $plugins->get('ai-moderation');
            $plugins->configure('ai-moderation', $current->version, [...$current->settings, 'rules' => 'Concurrent policy change.']);
        };
        $this->browser->submitForm('Update shared key', ['form[key]' => 'test-replacement-key']);
        self::assertResponseStatusCodeSame(409);
        self::assertTrue($readBlocked);
        self::assertSame($configuration->revision(), $ai->configuration()->revision());
        self::assertSame('test-original-key', $ai->key('openai', $configuration));

        $this->browser->request('GET', '/admin/ai/keys');
        $this->browser->submitForm('Update shared key', ['form[key]' => 'test-replacement-key']);
        self::assertResponseRedirects('/admin/ai/keys', 303);
        self::assertSame('test-replacement-key', $ai->key('openai', $ai->configuration()));
        $this->expectException(SharedAiSettingsChanged::class);
        $ai->key('openai', $configuration);
    }

    public function testAnUnreadableKeyIsPreservedBeforeReplacingIt(): void
    {
        $this->login();
        $this->credentials->set('openai', 'test-original-key');
        $this->credentialsUnreadable = true;
        $this->browser->request('GET', '/admin/ai/keys');
        $this->browser->submitForm('Update shared key', ['form[key]' => 'test-replacement-key']);
        self::assertResponseStatusCodeSame(422);
        self::assertSelectorTextContains('.form-errors', 'The saved API key could not be read.');
        $this->credentialsUnreadable = false;
        self::assertSame('test-original-key', $this->credentials->get('openai'));
    }

    public function testReviewFlagsLinkToTheExactCommentAndRemainAvailableWhenDisabled(): void
    {
        $id = $this->flaggedComment();
        $this->login();
        $this->browser->request('GET', '/admin/plugins/ai-moderation/reviews');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('.ai-review-state', 'Flagged');
        self::assertSelectorTextContains('.ai-review', '<script>A suspicious promotion</script>');
        self::assertSelectorNotExists('.ai-review script');
        $this->browser->clickLink('Open full comment');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '.moderation-comment');
        self::assertSelectorTextContains('.comment-review', 'AI review');
        $this->browser->submitForm('Approve');
        self::assertResponseRedirects('/admin/comments?status=all&id='.$id, 303);
        $this->browser->request('GET', '/admin/plugins/ai-moderation/reviews?id='.$id.'&filter=all');
        self::assertSelectorTextContains('.ai-review', 'Published');
        self::assertSelectorTextContains('.ai-review', 'Reviewed');
        self::assertSame('approved', self::getContainer()->get(CommentModeration::class)->get($id)->status);

        $this->credentials->set('openai', 'test-preserved-key-'.str_repeat('d', 24));
        $this->plugins()->disable('ai-moderation', $this->plugins()->get('ai-moderation')->version);
        $this->browser->request('GET', '/admin/plugins/ai-moderation/reviews?id='.$id.'&filter=all');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('body', 'Automatic checks are off');
        self::assertSelectorTextContains('.ai-review', 'Reviewed');
        self::assertSelectorExists('.ai-review button[disabled]');
        self::assertTrue($this->credentials->has('openai'));
        $this->browser->request('GET', '/admin/plugins/ai-moderation/reviews?filter=unknown');
        self::assertResponseStatusCodeSame(404);
        $this->browser->request('GET', '/admin/plugins/ai-moderation/reviews?page=0');
        self::assertResponseStatusCodeSame(404);
    }

    public function testReviewActionsRequireCsrfAndVersionsAndMissingKeysProduceActionableFailures(): void
    {
        $id = $this->flaggedComment();
        $this->credentials->remove('openai');
        $this->login();
        $crawler = $this->browser->request('GET', '/admin/plugins/ai-moderation/reviews?id='.$id.'&filter=all');
        $old = $crawler->selectButton('Mark reviewed')->form();
        $assessment = self::getContainer()->get(ReviewComments::class)->find($id);
        $this->browser->request('POST', '/admin/plugins/ai-moderation/reviews/'.$id.'/dismiss', [
            'review_action' => ['version' => $assessment->getVersion(), '_token' => 'invalid'],
        ]);
        self::assertResponseStatusCodeSame(403);
        self::assertSame('flagged', self::getContainer()->get(ReviewComments::class)->find($id)->getState());
        self::getContainer()->get(ReviewComments::class)->dismiss($id);
        $this->browser->submit($old);
        self::assertResponseStatusCodeSame(409);
        self::assertSame('dismissed', self::getContainer()->get(ReviewComments::class)->find($id)->getState());

        $this->browser->request('GET', '/admin/plugins/ai-moderation/reviews?id='.$id.'&filter=all');
        $this->browser->submitForm('Retry check');
        self::assertResponseRedirects();
        $this->browser->followRedirect();
        self::assertSelectorTextContains('[role="alert"]', 'Add an API key');
        self::assertSelectorTextContains('.ai-review-state', 'Check failed');
        self::assertSame('pending', self::getContainer()->get(CommentModeration::class)->get($id)->status);
    }

    private function plugins(): PluginManager
    {
        return self::getContainer()->get(PluginManager::class);
    }

    private function flaggedComment(): string
    {
        $posts = self::getContainer()->get(PostEditor::class);
        $post = $posts->save(bin2hex(random_bytes(16)), 0, 'Reviewable story', 'ai-story', [
            'version' => 1, 'type' => 'doc', 'content' => [
                ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'A public story.']]],
            ],
        ]);
        $posts->publish($post->id, $post->version);
        $comment = (self::getContainer()->get(SubmitComment::class))($post->id, $this->readerId, 'ai-reader', 'A suspicious comment.');
        $this->credentials->set('openai', 'test-key-for-existing-review');
        $this->plugins()->enable('ai-moderation', $this->plugins()->get('ai-moderation')->version);
        $plugin = $this->plugins()->get('ai-moderation');
        $assessment = new Assessment($comment->id, $comment->version, $plugin->version, 'openai', 'gpt-4o-mini', hash('sha256', $comment->body));
        $assessment->complete(true, ['spam'], '<script>A suspicious promotion</script>');
        self::getContainer()->get(AssessmentRepository::class)->save($assessment);

        return $comment->id;
    }

    private function login(string $account = 'admin'): void
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => 'ai-'.$account.'@example.test', '_password' => 'test-password-123']);
        self::assertResponseRedirects();
    }
}
