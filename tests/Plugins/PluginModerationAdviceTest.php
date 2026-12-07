<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use Cms89\AiModeration\Application\AssessmentResult;
use Cms89\AiModeration\Application\ProviderCredentials;
use Cms89\AiModeration\Application\SaveModerationSettings;
use Cms89\AiModeration\Application\SubmissionClassifier;
use Cms89\Classifieds\Domain\Category;
use Cms89\Classifieds\Domain\Listing;
use Cms89\Classifieds\Domain\ListingContent;
use Cms89\Classifieds\Domain\ListingStatus;
use Cms89\Cms\Identity\Domain\User;
use Cms89\Cms\Identity\Domain\UserRepository;
use Cms89\Cms\Identity\Infrastructure\Security\SecurityUser;
use Cms89\Cms\Plugins\Contracts\AiAccountModels;
use Cms89\Cms\Plugins\Contracts\AiModerationSubmission;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Plugins\Contracts\PluginSecrets;
use Cms89\Cms\Plugins\Contracts\SharedAiSettings;
use Cms89\Events\Domain\Event;
use Cms89\Events\Domain\EventDetails;
use Cms89\Events\Domain\EventStatus;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Tools\SchemaTool;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class PluginModerationAdviceTest extends WebTestCase
{
    private KernelBrowser $browser;
    private EntityManagerInterface $entities;
    private string $database;
    private array $environment;
    private array $calls = [];
    private array $sharedKeys = ['openai' => 'fake-shared-openai', 'mistral' => 'fake-shared-mistral'];
    private array $legacyKeys = ['ANTHROPIC_KEY' => 'fake-legacy-anthropic'];
    private int $modelLookups = 0;
    private bool $providerFails = false;
    private ?\Closure $whileReviewing = null;
    private User $admin;
    private User $member;

    protected function setUp(): void
    {
        $database = tempnam(sys_get_temp_dir(), 'cms89-plugin-ai-');
        self::assertIsString($database);
        $this->database = $database;
        $this->environment = [$_SERVER['DATABASE_URL'] ?? null, $_ENV['DATABASE_URL'] ?? null];
        $_SERVER['DATABASE_URL'] = $_ENV['DATABASE_URL'] = 'sqlite:///'.$database;

        $this->browser = self::createClient();
        $this->browser->disableReboot();
        $this->entities = self::getContainer()->get(EntityManagerInterface::class);
        (new SchemaTool($this->entities))->createSchema($this->entities->getMetadataFactory()->getAllMetadata());
        $users = self::getContainer()->get(UserRepository::class);
        $users->save($this->admin = new User('ai-admin@example.test', 'unused-encoded-password', 'admin'));
        $users->save($this->member = new User('ai-member@example.test', 'unused-encoded-password', 'user'));

        $keys = $this->createStub(ProviderCredentials::class);
        $keys->method('has')->willReturnCallback(fn (string $provider): bool => isset($this->sharedKeys[$provider]));
        $keys->method('get')->willReturnCallback(fn (string $provider): ?string => $this->sharedKeys[$provider] ?? null);
        $keys->method('set')->willReturnCallback(function (string $provider, string $key): void {
            $this->sharedKeys[$provider] = $key;
        });
        $keys->method('remove')->willReturnCallback(function (string $provider): void {
            unset($this->sharedKeys[$provider]);
        });
        self::getContainer()->set(ProviderCredentials::class, $keys);
        $editorialKeys = $this->createStub(PluginSecrets::class);
        $editorialKeys->method('has')->willReturnCallback(fn (string $plugin, string $key): bool => 'editorial-review' === $plugin && isset($this->legacyKeys[$key]));
        $editorialKeys->method('get')->willReturnCallback(fn (string $plugin, string $key): ?string => 'editorial-review' === $plugin ? ($this->legacyKeys[$key] ?? null) : null);
        self::getContainer()->set(PluginSecrets::class, $editorialKeys);
        $models = $this->createStub(AiAccountModels::class);
        $models->method('forSavedKeys')->willReturnCallback(function (callable $read, string $provider): array {
            ++$this->modelLookups;
            $models = ['openai' => 'gpt-4o-mini', 'mistral' => 'mistral-small-latest', 'anthropic' => 'claude-haiku-4-5'];
            self::assertNotNull($read($provider));

            return [$provider => ['models' => [$models[$provider]], 'status' => 'ready']];
        });
        self::getContainer()->set(AiAccountModels::class, $models);

        $classifier = $this->createStub(SubmissionClassifier::class);
        $classifier->method('classifySubmission')->willReturnCallback(function (string $provider, string $model, string $key, AiModerationSubmission $submission): AssessmentResult {
            $this->calls[] = [$provider, $model, $key, $submission->fields];
            if (null !== $this->whileReviewing) {
                ($this->whileReviewing)();
            }
            if ($this->providerFails) {
                throw new \RuntimeException('RAW provider response fake-api-secret');
            }

            return new AssessmentResult(true, ['spam'], 'This offer needs a closer look.');
        });
        self::getContainer()->set(SubmissionClassifier::class, $classifier);
        $this->browser->loginUser(new SecurityUser($this->admin));
        $plugins = self::getContainer()->get(PluginManager::class);
        foreach (['classifieds', 'events'] as $plugin) {
            $plugins->enable($plugin, $plugins->get($plugin)->version);
        }
    }

    protected function tearDown(): void
    {
        parent::tearDown();
        unlink($this->database);
        [$server, $env] = $this->environment;
        unset($_SERVER['DATABASE_URL'], $_ENV['DATABASE_URL']);
        if (null !== $server) {
            $_SERVER['DATABASE_URL'] = $server;
        }
        if (null !== $env) {
            $_ENV['DATABASE_URL'] = $env;
        }
    }

    public function testBothModulesUseSharedSettingsAndOnlySendPublicTextAfterConfirmation(): void
    {
        $listing = new Listing($this->member->getId(), Category::Donation, 'EUR', new \DateTimeImmutable(),
            new ListingContent('A library shelf', 'Free to collect.', 'Public display name', itemCondition: 'good', pickup: 'A personal address'));
        $listing->revise($listing->content(), [str_repeat('a', 32)], new \DateTimeImmutable());
        $event = $this->event();
        $this->entities->persist($listing);
        $this->entities->persist($event);
        $this->entities->flush();

        $listingPath = '/admin/plugins/classifieds/ai-review/'.$listing->getId();
        unset($this->sharedKeys['openai']);
        $this->browser->request('GET', $listingPath);
        self::assertSelectorTextContains('main', 'AI advice is unavailable');
        self::assertSelectorNotExists('main form');
        self::assertCount(0, $this->calls);

        $this->sharedKeys['openai'] = 'fake-shared-openai';
        $this->settings('mistral', 'mistral-small-latest');
        $this->browser->request('GET', '/admin/plugins/classifieds');
        self::assertSelectorExists('a[href="/admin/ai"]:contains("AI settings")');

        $this->browser->request('GET', $listingPath);
        self::assertSelectorTextContains('main', 'The provider will receive the following saved fields.');
        self::assertSelectorTextContains('main', 'Free to collect.');
        self::assertStringNotContainsString('A personal address', (string) $this->browser->getResponse()->getContent());
        self::assertStringNotContainsString('fake-shared-openai', (string) $this->browser->getResponse()->getContent());
        self::assertCount(0, $this->calls);

        $form = $this->browser->getCrawler()->selectButton('Request AI advice')->form();
        $data = $form->getPhpValues();
        $data['form']['_token'] = 'invalid';
        $this->browser->request('POST', $listingPath, $data);
        self::assertResponseStatusCodeSame(422);
        self::assertCount(0, $this->calls);

        $this->browser->request('GET', $listingPath);
        $this->whileReviewing = static function (): void {
            $plugin = self::getContainer()->get(PluginManager::class)->get('ai-moderation');
            self::getContainer()->get(SaveModerationSettings::class)->savePolicy($plugin->version, 'Different comment rules.', 'flag', 'background');
        };
        $this->browser->submitForm('Request AI advice');
        $this->whileReviewing = null;
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('main', 'Potential issues found');
        self::assertSelectorTextContains('main', 'This offer needs a closer look.');
        self::assertSame(ListingStatus::Pending, $listing->getStatus());
        self::assertSame([['mistral', 'mistral-small-latest', 'fake-shared-mistral', [
            'Title' => 'A library shelf', 'Description' => 'Free to collect.', 'Category' => 'donation',
        ]]], $this->calls);

        $eventPath = '/admin/plugins/events/ai-review/'.$event->id();
        $this->browser->request('GET', $eventPath);
        $this->browser->submitForm('Request AI advice');
        self::assertResponseIsSuccessful();
        self::assertSame(EventStatus::Pending, $event->status());
        self::assertContains(['mistral', 'mistral-small-latest', 'fake-shared-mistral', [
            'Title' => 'Market event', 'Description' => 'Neighborhood gathering.',
        ]], $this->calls);

        $this->browser->request('GET', '/admin/plugins/events');
        self::assertSelectorExists('a[href="/admin/ai"]:contains("AI settings")');
        $this->settings('mistral', 'mistral-small-latest', enabled: false);
        foreach ([$listingPath, $eventPath] as $path) {
            $this->browser->request('GET', $path);
            self::assertSelectorTextContains('main', 'AI advice is unavailable');
            self::assertSelectorNotExists('main form');
        }

        $this->browser->loginUser(new SecurityUser($this->member));
        $this->browser->request('GET', $listingPath);
        self::assertResponseStatusCodeSame(403);
        self::assertCount(2, $this->calls);
    }

    public function testProviderFailureAndConcurrentEditLeaveManualModerationAvailable(): void
    {
        $this->settings('mistral', 'mistral-small-latest');
        $event = $this->event();
        $this->entities->persist($event);
        $this->entities->flush();
        $path = '/admin/plugins/events/ai-review/'.$event->id();

        $this->providerFails = true;
        $this->browser->request('GET', $path);
        $this->browser->submitForm('Request AI advice');
        self::assertResponseStatusCodeSame(503);
        self::assertSelectorTextContains('main [role="alert"]', 'The provider could not complete its review.');
        self::assertSelectorExists('main a[href="/admin/plugins/events/'.$event->id().'/edit"]');
        self::assertStringNotContainsString('fake-api-secret', (string) $this->browser->getResponse()->getContent());
        self::assertSame(EventStatus::Pending, $event->status());

        $this->providerFails = false;
        $this->whileReviewing = static function () use ($event): void {
            $entities = self::getContainer()->get(EntityManagerInterface::class);
            $current = $entities->find(Event::class, $event->id());
            self::assertInstanceOf(Event::class, $current);
            $details = $current->details();
            $details->description = 'Updated after the request started.';
            $current->edit($details, EventStatus::Pending);
            $entities->flush();
        };
        $this->browser->request('GET', $path);
        $this->browser->submitForm('Request AI advice');
        self::assertResponseStatusCodeSame(409);
        self::assertSelectorTextContains('main [role="alert"]', 'The submission changed while the provider was reviewing it.');
        self::assertSelectorTextNotContains('main', 'This offer needs a closer look.');
        self::assertSame(EventStatus::Pending, $event->status());
    }

    public function testWorkspaceListsUsagesAndLinksWithoutRequestingModels(): void
    {
        $plugins = self::getContainer()->get(PluginManager::class);
        $classifieds = $plugins->get('classifieds');
        $plugins->configure('classifieds', $classifieds->version, [...$classifieds->settings, 'aiProvider' => 'mistral', 'aiModel' => 'mistral-small-latest']);
        $events = $plugins->get('events');
        $plugins->configure('events', $events->version, [...$events->settings, 'aiProvider' => 'anthropic', 'aiModel' => 'claude-haiku-4-5']);
        $editorial = $plugins->get('editorial-review');
        $editorial = $plugins->configure('editorial-review', $editorial->version, [...$editorial->settings, 'provider' => 'anthropic', 'model' => 'claude-haiku-4-5']);
        $plugins->enable('editorial-review', $editorial->version);

        $this->browser->request('GET', '/admin/ai');
        self::assertResponseIsSuccessful();
        self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('no-store'));
        self::assertSelectorExists('#workspace-sidebar a.active[href="/admin/ai"]');
        self::assertSelectorTextContains('#workspace-sidebar a[href="/admin/connections"]', 'AI connections');
        self::assertSelectorExists('main a[href="/admin/ai/keys"]');
        self::assertSelectorNotExists('main .table-wrap');
        self::assertSelectorCount(4, 'main .plugin-workspace .plugin-records > li[data-ai-usage]');
        self::assertSelectorTextContains('[data-ai-key-status="mistral"] .status-badge', 'Key saved');
        self::assertSelectorTextContains('[data-ai-key-status="anthropic"] .status-badge', 'Key saved');
        self::assertSelectorTextContains('[aria-labelledby="ai-shared-status"] code', 'gpt-4o-mini');
        self::assertSelectorTextNotContains('main', 'mistral-small-latest');
        self::assertSelectorTextContains('[data-ai-usage="classifieds"]', 'Configured');
        self::assertSelectorExists('[data-ai-usage="classifieds"] a[href="/admin/plugins/classifieds"]');
        self::assertSelectorTextContains('[data-ai-usage="events"] .status-badge', 'Configured');
        self::assertSelectorExists('[data-ai-usage="events"] a[href="/admin/plugins/events"]');
        self::assertSelectorTextContains('[data-ai-usage="ai-moderation"]', 'Plugin disabled');
        self::assertSelectorExists('[data-ai-usage="ai-moderation"] a[href="/admin/plugins/ai-moderation"]');
        self::assertSelectorTextContains('[data-ai-usage="editorial-review"]', 'Configured');
        // Editorial review has no settings of its own, so AI settings doesn't link back to the plugin list.
        self::assertSelectorNotExists('[data-ai-usage="editorial-review"] a');
        self::assertStringNotContainsString('fake-shared-openai', (string) $this->browser->getResponse()->getContent());
        self::assertStringNotContainsString('fake-shared-mistral', (string) $this->browser->getResponse()->getContent());
        self::assertSame(0, $this->modelLookups);
        self::assertCount(0, $this->calls);

        $editor = new User('ai-editor@example.test', 'unused-encoded-password', 'editor');
        self::getContainer()->get(UserRepository::class)->save($editor);
        $this->browser->loginUser(new SecurityUser($editor));
        $this->browser->request('GET', '/admin/ai');
        self::assertResponseStatusCodeSame(403);
        $this->browser->request('GET', '/admin/ai/keys');
        self::assertResponseStatusCodeSame(403);
        $this->browser->request('GET', '/admin/connections');
        self::assertResponseIsSuccessful();
        self::assertSelectorNotExists('#workspace-sidebar a[href="/admin/ai"]');
        self::assertSelectorExists('#workspace-sidebar a.active[href="/admin/connections"]');
    }

    public function testSharedKeysPagePreservesLegacyKeysAndSuppressesExplicitRemoval(): void
    {
        $plugins = self::getContainer()->get(PluginManager::class);
        $comments = $plugins->get('ai-moderation');
        $comments = $plugins->enable('ai-moderation', $comments->version);
        $this->browser->request('GET', '/admin/ai/keys');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('#workspace-sidebar a.active[href="/admin/ai"]');
        self::assertSelectorExists('main a[href="/admin/ai"]');
        self::assertSelectorExists('main input[type="password"][name="form[key]"]');
        self::assertStringNotContainsString('fake-shared-openai', (string) $this->browser->getResponse()->getContent());
        self::assertStringNotContainsString('fake-shared-mistral', (string) $this->browser->getResponse()->getContent());

        $form = $this->browser->getCrawler()->selectButton('Update shared key')->form();
        $data = $form->getPhpValues();
        $data['form']['_token'] = 'invalid';
        $data['form']['key'] = 'test-secret-invalid-csrf';
        $this->browser->enableProfiler();
        $this->browser->request('POST', '/admin/%61i/keys', $data);
        self::assertResponseStatusCodeSame(422);
        self::assertFalse($this->browser->getResponse()->headers->has('X-Debug-Token'));
        self::assertFalse((bool) $this->browser->getProfile());
        self::assertSame('fake-shared-openai', $this->sharedKeys['openai']);
        self::assertStringNotContainsString('test-secret-invalid-csrf', (string) $this->browser->getResponse()->getContent());

        $this->browser->request('GET', '/admin/ai/keys');
        $ai = self::getContainer()->get(SharedAiSettings::class);
        self::assertSame('fake-legacy-anthropic', $ai->key('anthropic', $ai->configuration()));
        $this->browser->submitForm('Update shared key', ['form[provider]' => 'anthropic', 'form[remove]' => true]);
        self::assertResponseRedirects('/admin/ai/keys', 303);
        self::assertSame('fake-legacy-anthropic', $this->legacyKeys['ANTHROPIC_KEY']);
        self::assertNull($ai->key('anthropic', $ai->configuration()));
        self::assertSame('fake-shared-openai', $this->sharedKeys['openai']);
        self::assertSame($comments->version + 1, $plugins->get('ai-moderation')->version);

        $this->browser->request('GET', '/admin/ai/keys');
        $this->browser->submitForm('Update shared key', ['form[provider]' => 'anthropic', 'form[key]' => 'test-anthropic-replacement']);
        self::assertResponseRedirects('/admin/ai/keys', 303);
        self::assertSame('test-anthropic-replacement', $this->sharedKeys['anthropic']);
        self::assertSame('fake-shared-openai', $this->sharedKeys['openai']);
        $updated = $plugins->get('ai-moderation');
        self::assertSame('openai', $updated->settings['provider']);
        self::assertSame($comments->settings['model'], $updated->settings['model']);
        self::assertSame($comments->settings['keyRevision'] + 2, $updated->settings['keyRevision']);
        self::assertSame('test-anthropic-replacement', $ai->key('anthropic', $ai->configuration()));
        $this->browser->followRedirect();
        self::assertStringNotContainsString('test-anthropic-replacement', (string) $this->browser->getResponse()->getContent());
        self::assertSame(0, $this->modelLookups);
        self::assertCount(0, $this->calls);
    }

    public function testTheSharedConfigurationPrefersTheExistingSharedPairThenAdoptsAnEditorialPair(): void
    {
        $plugins = self::getContainer()->get(PluginManager::class);
        $editorial = $plugins->get('editorial-review');
        $plugins->configure('editorial-review', $editorial->version, [...$editorial->settings, 'provider' => 'anthropic', 'model' => 'claude-haiku-4-5']);

        $ai = self::getContainer()->get(SharedAiSettings::class);
        $configuration = $ai->configuration();
        self::assertSame('openai', $configuration->provider);
        self::assertSame('gpt-4o-mini', $configuration->model);

        unset($this->sharedKeys['openai']);
        $configuration = $ai->configuration();
        self::assertSame('anthropic', $configuration->provider);
        self::assertSame('claude-haiku-4-5', $configuration->model);
        self::assertSame('fake-legacy-anthropic', $ai->key($configuration->provider, $configuration));
        self::assertFalse($configuration->automaticCommentsReady);
        $this->browser->request('GET', '/admin/ai');
        self::assertSelectorTextContains('[aria-labelledby="ai-shared-status"] code', 'claude-haiku-4-5');
        $this->browser->request('GET', '/admin/ai/keys');
        $this->browser->submitForm('Update shared key', ['form[provider]' => 'anthropic', 'form[key]' => 'replacement-key']);
        self::assertResponseRedirects('/admin/ai/keys', 303);
        self::assertFalse($ai->configuration()->automaticCommentsReady);
        $this->browser->followRedirect();
        self::assertSelectorTextContains('main', 'Save the shared settings to confirm the provider and model for automatic comment checks.');
        $this->browser->submitForm('Save shared AI settings');
        self::assertResponseRedirects('/admin/ai/keys', 303);
        self::assertTrue($ai->configuration()->automaticCommentsReady);
        self::assertSame(0, $this->modelLookups);
        self::assertCount(0, $this->calls);
    }

    private function settings(string $provider, string $model, bool $enabled = true): void
    {
        $path = '/admin/ai/keys';
        $this->browser->request('GET', $path.'?provider='.$provider.'&refresh=1');
        self::assertResponseIsSuccessful();
        $this->browser->submitForm('Save shared AI settings', [
            'ai_provider_settings[provider]' => $provider,
            'ai_provider_settings[model]' => $model,
            'ai_provider_settings[enabled]' => $enabled,
        ]);
        self::assertResponseRedirects($path, 303);
    }

    private function event(): Event
    {
        return new Event(new EventDetails('Market event', 'Neighborhood gathering.', 'Community building', new \DateTimeImmutable('tomorrow'), url: 'https://example.test/booking'), str_repeat('b', 32), 'Organizer display name', EventStatus::Pending);
    }
}
