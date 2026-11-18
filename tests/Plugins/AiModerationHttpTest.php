<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use App\Blog\Application\Comments\SubmitComment;
use App\Blog\Contracts\CommentModeration;
use App\Blog\Contracts\PostEditor;
use App\Identity\Application\ManageUsers;
use App\Plugins\Contracts\PluginManager;
use App\Tests\Support\TestDatabase;
use Cms89\AiModeration\Application\AssessmentResult;
use Cms89\AiModeration\Application\CommentClassifier;
use Cms89\AiModeration\Application\ProviderCredentials;
use Cms89\AiModeration\Application\ReviewComments;
use Cms89\AiModeration\Domain\Assessment;
use Cms89\AiModeration\Domain\AssessmentRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class AiModerationHttpTest extends WebTestCase
{
    private KernelBrowser $browser;
    private ProviderCredentials $credentials;
    private CommentClassifier $classifier;
    private string $readerId;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->disableReboot();
        $this->browser->setServerParameter('REMOTE_ADDR', '2001:db8::'.bin2hex(random_bytes(2)));
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $this->credentials = new class implements ProviderCredentials {
            public array $keys = [];
            public ?\Closure $afterSet = null;

            public function get(string $provider): ?string
            {
                return $this->keys[$provider] ?? null;
            }

            public function has(string $provider): bool
            {
                return isset($this->keys[$provider]);
            }

            public function remove(string $provider): void
            {
                unset($this->keys[$provider]);
            }

            public function set(string $provider, #[\SensitiveParameter] string $key): void
            {
                $this->keys[$provider] = $key;
                $callback = $this->afterSet;
                $this->afterSet = null;
                $callback?->__invoke();
            }
        };
        $this->classifier = new class implements CommentClassifier {
            public array $calls = [];
            public bool $fail = false;

            public function classify(string $provider, string $model, #[\SensitiveParameter] string $apiKey, string $rules, string $body): AssessmentResult
            {
                $this->calls[] = ['provider' => $provider, 'model' => $model, 'key' => $apiKey, 'rules' => $rules, 'body' => $body];
                if ($this->fail) {
                    throw new \RuntimeException('A provider diagnostic containing '.$apiKey);
                }

                return new AssessmentResult(false, [], 'No concerns in the sample.');
            }
        };
        self::getContainer()->set(ProviderCredentials::class, $this->credentials);
        self::getContainer()->set(CommentClassifier::class, $this->classifier);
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
        self::assertSelectorExists('select[name="ai_settings[processing]"] option[value="background"][selected]');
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
            $this->browser->request('GET', '/admin/plugins/ai-moderation');
            $this->browser->enableProfiler();
            $this->browser->submitForm('Save AI settings', [
                'ai_settings[provider]' => $provider, 'ai_settings[model]' => '', 'ai_settings[apiKey]' => $key,
            ]);
            self::assertResponseRedirects('/admin/plugins/ai-moderation', 303);
            self::assertFalse((bool) $this->browser->getProfile());
            self::assertFalse($this->browser->getResponse()->headers->has('X-Debug-Token'));
            self::assertSame($key, $this->credentials->get($provider));
            $plugin = $this->plugins()->get('ai-moderation');
            self::assertSame($provider, $plugin->settings['provider']);
            self::assertSame($model, $plugin->settings['model']);
            self::assertStringNotContainsString($key, json_encode($plugin->settings, JSON_THROW_ON_ERROR));
            $this->browser->followRedirect();
            self::assertInputValueSame('ai_settings[apiKey]', '');
            self::assertSelectorTextContains('body', 'API key saved for');
            self::assertStringNotContainsString($key, (string) $this->browser->getResponse()->getContent());

            $this->browser->submitForm('Test saved connection');
            self::assertResponseRedirects('/admin/plugins/ai-moderation', 303);
            $this->browser->followRedirect();
            self::assertSelectorTextContains('[role="status"]', 'Connection successful');
        }
        self::assertSame(['openai', 'anthropic', 'mistral'], array_column($this->classifier->calls, 'provider'));
        foreach ($this->classifier->calls as $call) {
            self::assertSame('Thank you for sharing this helpful article. I enjoyed reading it.', $call['body']);
            self::assertStringNotContainsString('ai-admin@example.test', $call['body']);
        }
        $this->classifier->fail = true;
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
        $crawler = $this->browser->request('GET', '/admin/plugins/ai-moderation');
        $stale = $crawler->selectButton('Save AI settings')->form();
        $plugin = $this->plugins()->get('ai-moderation');
        $this->plugins()->configure('ai-moderation', $plugin->version, [...$plugin->settings, 'rules' => 'Newer saved rules.']);
        $this->browser->submit($stale, ['ai_settings[apiKey]' => $replacement]);
        self::assertResponseStatusCodeSame(409);
        self::assertSame($original, $this->credentials->get('openai'));
        self::assertStringNotContainsString($replacement, (string) $this->browser->getResponse()->getContent());
        $current = $this->plugins()->get('ai-moderation');
        $this->browser->request('POST', '/admin/plugins/ai-moderation', ['ai_settings' => [
            ...$current->settings, 'version' => $current->version, 'apiKey' => $replacement, '_token' => 'invalid',
        ]]);
        self::assertResponseStatusCodeSame(422);
        self::assertSame($original, $this->credentials->get('openai'));
        self::assertStringNotContainsString($replacement, (string) $this->browser->getResponse()->getContent());

        $this->browser->request('GET', '/admin/plugins/ai-moderation');
        $plugins = $this->plugins();
        $this->credentials->afterSet = static function () use ($plugins): void {
            $current = $plugins->get('ai-moderation');
            $plugins->configure('ai-moderation', $current->version, [...$current->settings, 'rules' => 'Another administrator changed the rules.']);
        };
        $this->browser->submitForm('Save AI settings', ['ai_settings[apiKey]' => $replacement]);
        self::assertResponseStatusCodeSame(409);
        self::assertSame($original, $this->credentials->get('openai'));
        self::assertSame('Another administrator changed the rules.', $this->plugins()->get('ai-moderation')->settings['rules']);

        $this->browser->request('GET', '/admin/plugins/ai-moderation');
        $this->browser->submitForm('Save AI settings', ['ai_settings[removeKey]' => true]);
        self::assertResponseRedirects('/admin/plugins/ai-moderation', 303);
        self::assertFalse($this->credentials->has('openai'));
        $this->browser->request('POST', '/admin/plugins/ai-moderation/test', ['connection_test' => ['version' => '1', '_token' => 'invalid']]);
        self::assertResponseStatusCodeSame(403);
        self::assertCount(0, $this->classifier->calls);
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
