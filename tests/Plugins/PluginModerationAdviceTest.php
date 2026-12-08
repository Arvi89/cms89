<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use App\Tests\Support\ConfiguresAi;
use App\Tests\Support\FixtureAccountModels;
use Cms89\AiModeration\Application\AssessmentResult;
use Cms89\AiModeration\Application\SaveModerationSettings;
use Cms89\AiModeration\Application\SubmissionClassifier;
use Cms89\Classifieds\Domain\Category;
use Cms89\Classifieds\Domain\Listing;
use Cms89\Classifieds\Domain\ListingContent;
use Cms89\Classifieds\Domain\ListingStatus;
use Cms89\Cms\Ai\Application\AccountModels;
use Cms89\Cms\Identity\Domain\User;
use Cms89\Cms\Identity\Domain\UserRepository;
use Cms89\Cms\Identity\Infrastructure\Security\SecurityUser;
use Cms89\Cms\Plugins\Contracts\AiModerationSubmission;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Events\Domain\Event;
use Cms89\Events\Domain\EventDetails;
use Cms89\Events\Domain\EventStatus;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Tools\SchemaTool;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class PluginModerationAdviceTest extends WebTestCase
{
    use ConfiguresAi;

    private KernelBrowser $browser;
    private EntityManagerInterface $entities;
    private string $database;
    private array $environment;
    private array $calls = [];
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

        $models = $this->createStub(AccountModels::class);
        $models->method('forKey')->willReturnCallback(function (string $provider): array {
            ++$this->modelLookups;

            return ['models' => [FixtureAccountModels::MODELS[$provider]], 'status' => 'ready'];
        });
        $this->useAiFixtures($models);
        $this->providerKeys->keys = ['openai' => 'fake-shared-openai', 'mistral' => 'fake-shared-mistral'];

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

    public function testBothModulesUseAiSettingsAndOnlySendPublicTextAfterConfirmation(): void
    {
        $listing = new Listing($this->member->getId(), Category::Donation, 'EUR', new \DateTimeImmutable(),
            new ListingContent('A library shelf', 'Free to collect.', 'Public display name', itemCondition: 'good', pickup: 'A personal address'));
        $listing->revise($listing->content(), [str_repeat('a', 32)], new \DateTimeImmutable());
        $event = $this->event();
        $this->entities->persist($listing);
        $this->entities->persist($event);
        $this->entities->flush();

        $listingPath = '/admin/plugins/classifieds/ai-review/'.$listing->getId();
        $this->browser->request('GET', $listingPath);
        self::assertSelectorTextContains('main', 'AI advice is unavailable');
        $this->configureAi('openai', key: null);
        unset($this->providerKeys->keys['openai']);
        $this->browser->request('GET', $listingPath);
        self::assertSelectorTextContains('main', 'AI advice is unavailable');
        self::assertSelectorNotExists('main form');
        self::assertCount(0, $this->calls);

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

    public function testOpeningAiSettingsNeverAsksTheProviderForModels(): void
    {
        $this->configureAi('mistral', key: 'fake-shared-mistral');
        $this->browser->request('GET', '/admin/ai');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('[data-ai-usage="classifieds"] .status-badge', 'Ready');
        self::assertSelectorTextContains('[data-ai-usage="events"] .status-badge', 'Ready');
        self::assertStringNotContainsString('fake-shared-openai', (string) $this->browser->getResponse()->getContent());
        self::assertStringNotContainsString('fake-shared-mistral', (string) $this->browser->getResponse()->getContent());
        self::assertSame(0, $this->modelLookups);
        self::assertCount(0, $this->calls);
    }

    private function settings(string $provider, string $model, bool $enabled = true): void
    {
        $path = '/admin/ai';
        $this->browser->request('GET', $path.'?provider='.$provider.'&refresh=1');
        self::assertResponseIsSuccessful();
        $values = ['provider_choice[provider]' => $provider, 'provider_choice[model]' => $model];
        // A site that is not set up yet has no switch: its first save turns AI on.
        if ($this->browser->getCrawler()->filter('input[name="provider_choice[enabled]"]')->count() > 0) {
            $values['provider_choice[enabled]'] = $enabled;
        } else {
            self::assertTrue($enabled, 'Turn AI off only once it is set up.');
        }
        $this->browser->submitForm('Save AI settings', $values);
        self::assertResponseRedirects($path, 303);
    }

    private function event(): Event
    {
        return new Event(new EventDetails('Market event', 'Neighborhood gathering.', 'Community building', new \DateTimeImmutable('tomorrow'), url: 'https://example.test/booking'), str_repeat('b', 32), 'Organizer display name', EventStatus::Pending);
    }
}
