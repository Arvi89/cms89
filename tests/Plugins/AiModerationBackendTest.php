<?php

declare(strict_types=1);

namespace App\Tests\Plugins;

use Cms89\AiModeration\AiModerationPlugin;
use Cms89\AiModeration\Application\AssessmentResult;
use Cms89\AiModeration\Application\CheckComment;
use Cms89\AiModeration\Application\CheckCommentHandler;
use Cms89\AiModeration\Application\CommentClassifier;
use Cms89\AiModeration\Application\ProviderCredentials;
use Cms89\AiModeration\Application\ReviewComments;
use Cms89\AiModeration\Application\SharedAi;
use Cms89\AiModeration\Domain\Assessment;
use Cms89\AiModeration\Domain\AssessmentConflict;
use Cms89\AiModeration\Infrastructure\Http\DeliverCommentChecks;
use Cms89\AiModeration\Infrastructure\Persistence\DoctrineAssessmentRepository;
use Cms89\Cms\Comments\Contracts\CommentModeration;
use Cms89\Cms\Comments\Contracts\CommentReviewActions;
use Cms89\Cms\Comments\Contracts\CommentSnapshot;
use Cms89\Cms\Comments\Contracts\Event\CommentModerated;
use Cms89\Cms\Comments\Contracts\Event\CommentSubmitted;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Plugins\Contracts\PluginSecrets;
use Cms89\Cms\Plugins\Contracts\PluginView;
use Cms89\Cms\Shared\Error\UserFacingError;
use Doctrine\DBAL\DriverManager;
use Doctrine\ORM\EntityManager;
use Doctrine\ORM\Mapping\Driver\SimplifiedXmlDriver;
use Doctrine\ORM\ORMSetup;
use Doctrine\ORM\Tools\SchemaTool;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\Stub;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\Lock\Store\InMemoryStore;
use Symfony\Component\Messenger\Envelope;
use Symfony\Component\Messenger\MessageBusInterface;
use Symfony\Component\RateLimiter\RateLimiterFactory;
use Symfony\Component\RateLimiter\Storage\InMemoryStorage;
use Symfony\Component\Serializer\Encoder\JsonEncoder;
use Symfony\Component\Serializer\Normalizer\ObjectNormalizer;
use Symfony\Component\Serializer\Serializer;

final class AiModerationBackendTest extends KernelTestCase
{
    private EntityManager $em;
    private DoctrineAssessmentRepository $assessments;
    private ReviewComments $reviews;
    private CheckCommentHandler $handler;
    private AiModerationPlugin $definition;
    private CommentClassifier&Stub $classifier;
    private ?\Closure $classification = null;
    private int $calls = 0;
    private MessageBusInterface&Stub $bus;
    private PluginView $plugin;
    private ?CommentSnapshot $comment;
    private ?string $key = 'private-test-key';
    private ?string $legacyKey = null;
    /** @var list<CheckComment> */
    private array $queued = [];
    private bool $held = false;
    private bool $transportFails = false;
    private RateLimiterFactory $limiter;

    protected function setUp(): void
    {
        $config = ORMSetup::createConfig(isDevMode: true);
        $config->setMetadataDriverImpl(new SimplifiedXmlDriver([dirname(__DIR__, 2).'/packages/ai-moderation/config/doctrine' => 'Cms89\\AiModeration\\Domain']));
        $config->enableNativeLazyObjects(true);
        $this->em = new EntityManager(DriverManager::getConnection(['driver' => 'pdo_sqlite', 'memory' => true]), $config);
        (new SchemaTool($this->em))->createSchema([$this->em->getClassMetadata(Assessment::class)]);
        $this->assessments = new DoctrineAssessmentRepository($this->em);
        $credentials = $this->createStub(ProviderCredentials::class);
        $credentials->method('get')->willReturnCallback(fn () => $this->key);
        $credentials->method('has')->willReturnCallback(fn (): bool => null !== $this->key);
        $this->definition = new AiModerationPlugin();
        $this->plugin = $this->pluginView();
        $this->comment = new CommentSnapshot(str_repeat('a', 32), str_repeat('b', 32), 'Read my unrelated promotional link.', 'approved', 1);
        $plugins = $this->createStub(PluginManager::class);
        $plugins->method('get')->willReturnCallback(fn () => $this->plugin);
        $plugins->method('isEnabled')->willReturnCallback(fn () => $this->plugin->enabled);
        $plugins->method('settings')->willReturnCallback(fn () => $this->plugin->settings);
        $legacy = $this->createStub(PluginSecrets::class);
        $legacy->method('get')->willReturnCallback(fn () => $this->legacyKey);
        $legacy->method('has')->willReturnCallback(fn (): bool => null !== $this->legacyKey);
        $ai = new SharedAi($plugins, $credentials, $legacy, new LockFactory(new InMemoryStore()));
        $comments = $this->createStub(CommentModeration::class);
        $comments->method('get')->willReturnCallback(fn () => $this->comment);
        $comments->method('hold')->willReturnCallback(function (string $id, int $version): bool {
            if (null === $this->comment || $id !== $this->comment->id || $version !== $this->comment->version || 'approved' !== $this->comment->status) {
                return false;
            }
            $this->comment = new CommentSnapshot($id, $this->comment->postId, $this->comment->body, 'pending', $version + 1);
            $this->held = true;
            $this->reviews->moderated(new CommentModerated($id, $version + 1, 'approved', 'pending', automatic: true));

            return true;
        });
        $this->bus = $this->createStub(MessageBusInterface::class);
        $this->bus->method('dispatch')->willReturnCallback(function (object $message): Envelope {
            self::assertInstanceOf(CheckComment::class, $message);
            self::assertGreaterThan(0, $this->em->getConnection()->getTransactionNestingLevel());
            self::assertNotNull($this->assessments->find($message->commentId));
            if ($this->transportFails) {
                throw new \RuntimeException('Queue unavailable.');
            }
            $this->queued[] = $message;

            return new Envelope($message);
        });
        $this->classifier = $this->createStub(CommentClassifier::class);
        $this->classifier->method('classify')->willReturnCallback(function (...$arguments): AssessmentResult {
            ++$this->calls;

            return null !== $this->classification ? ($this->classification)(...$arguments) : new AssessmentResult(false, [], 'No issues flagged.');
        });
        $this->limiter = new RateLimiterFactory(['id' => 'ai-test', 'policy' => 'sliding_window', 'limit' => 1000, 'interval' => '1 hour'], new InMemoryStorage());
        $this->handler = new CheckCommentHandler(
            $this->assessments, $comments, $plugins, $ai, $this->classifier,
            new LockFactory(new InMemoryStore()),
            $this->limiter,
        );
        $delivery = new DeliverCommentChecks($this->bus, new RequestStack(), $this->handler, $this->em->getConnection(), $this->assessments);
        $this->reviews = new ReviewComments($this->assessments, $comments, $plugins, $ai, $delivery, $this->createStub(CommentReviewActions::class));
    }

    protected function tearDown(): void
    {
        $this->em->close();
        $this->em->getConnection()->close();
        parent::tearDown();
    }

    private function pluginView(bool $enabled = true, int $version = 1, string $action = 'flag', string $processing = 'background', bool $sharedConfigured = false): PluginView
    {
        return new PluginView(
            'ai-moderation', 'AI moderation', '1.0.0', 'AI reviews', $enabled, $version,
            $this->definition->normalizeSettings(['action' => $action, 'processing' => $processing, 'sharedConfigured' => $sharedConfigured]), 'admin_ai_moderation', true, null,
        );
    }

    private function request(): CheckComment
    {
        $this->reviews->queue($this->comment->id);

        return $this->queued[array_key_last($this->queued)];
    }

    public function testAnUnconfirmedEditorialKeyIsOnlyUsedForRequestedCommentChecks(): void
    {
        $this->key = null;
        $this->legacyKey = 'editorial-key';
        $id = $this->comment->id;

        $this->reviews->submitted(new CommentSubmitted($id, 1));
        self::assertNull($this->assessments->find($id));
        self::assertCount(0, $this->queued);

        $manual = $this->request();
        self::assertTrue($manual->manual);
        $serializer = new Serializer([new ObjectNormalizer()], [new JsonEncoder()]);
        $legacy = $serializer->deserialize(json_encode(['commentId' => $manual->commentId, 'generation' => $manual->generation], JSON_THROW_ON_ERROR), CheckComment::class, 'json');
        self::assertFalse($legacy->manual);
        ($this->handler)($legacy);
        self::assertSame('skipped', $this->assessments->find($id)?->getState());
        self::assertSame(0, $this->calls);

        ($this->handler)($this->request());
        self::assertSame(1, $this->calls);

        // A saved shared configuration also lets messages created before the upgrade run automatically.
        $this->plugin = $this->pluginView(version: 2, sharedConfigured: true);
        $this->reviews->queue($id, manual: false);
        $automatic = $this->queued[array_key_last($this->queued)];
        self::assertFalse($automatic->manual);
        ($this->handler)($automatic);
        self::assertSame(2, $this->calls);
    }

    public function testNewSitesCheckDuringTheRequestLegacySettingsKeepBackgroundProcessingAndBothModesAreValidated(): void
    {
        self::assertSame('request', $this->definition->normalizeSettings([])['processing']);
        self::assertSame('background', $this->definition->normalizeSettings(['action' => 'hold'])['processing']);
        self::assertSame('request', $this->definition->normalizeSettings(['processing' => 'request'])['processing']);
        $this->expectException(UserFacingError::class);
        $this->definition->normalizeSettings(['processing' => 'unknown']);
    }

    public function testRequestProcessingWithoutAnHttpRequestIsRejectedWithoutLosingTheCheck(): void
    {
        $this->plugin = $this->pluginView(processing: 'request');
        try {
            $this->reviews->queue($this->comment->id);
            self::fail('Command-line callers need background processing.');
        } catch (UserFacingError $error) {
            self::assertStringContainsString('HTTP request', $error->getMessage());
        }
        self::assertSame(0, $this->assessments->count());
        self::assertSame([], $this->queued);
        self::assertSame(0, $this->calls);
    }

    public function testCommentEventsQueueDurablyOnceWithoutSerializingTheCommentOrKey(): void
    {
        $event = new CommentSubmitted($this->comment->id, 1);
        $this->reviews->submitted($event);
        $this->reviews->submitted($event);
        self::assertCount(1, $this->queued);
        $message = $this->queued[0];
        self::assertSame(['commentId', 'generation', 'manual'], array_keys(get_object_vars($message)));
        self::assertFalse($message->manual);
        self::assertStringNotContainsString($this->key, serialize($message));
        self::assertStringNotContainsString($this->comment->body, serialize($message));
        $saved = $this->reviews->find($this->comment->id);
        self::assertSame('queued', $saved->getState());
        self::assertSame(1, $saved->getCommentVersion());
        self::assertSame(hash('sha256', $this->comment->body), $saved->getBodyHash());
        self::assertSame(1, $this->reviews->counts()['queued']);
    }

    public function testFlagOnlyLeavesPublishedCommentVisibleAndDuplicateMessagesDoNotRecallProvider(): void
    {
        $message = $this->request();
        $this->classification = function ($provider, $model, $key, $rules, $body): AssessmentResult {
            self::assertSame(0, $this->em->getConnection()->getTransactionNestingLevel());
            self::assertSame('openai', $provider);
            self::assertSame('gpt-4o-mini', $model);
            self::assertSame($this->key, $key);
            self::assertSame($this->comment->body, $body);

            return new AssessmentResult(true, ['spam'], 'Unrelated promotional links.');
        };
        ($this->handler)($message);
        ($this->handler)($message);
        self::assertSame(1, $this->calls);
        self::assertSame('approved', $this->comment->status);
        self::assertFalse($this->held);
        $saved = $this->reviews->find($message->commentId);
        self::assertSame('flagged', $saved->getState());
        self::assertSame(['spam'], $saved->getCategories());
        self::assertSame('Unrelated promotional links.', $saved->getReason());
        self::assertNotNull($saved->getCheckedAt());
        self::assertSame(1, $this->reviews->list()->total);
    }

    public function testOptInAutomaticHoldPreservesTheFlagAndMovesOnlyTheExpectedPublishedComment(): void
    {
        $this->plugin = $this->pluginView(action: 'hold');
        $message = $this->request();
        $this->classification = static fn () => new AssessmentResult(true, ['spam'], 'Unrelated promotional links.');
        ($this->handler)($message);
        self::assertTrue($this->held);
        self::assertSame('pending', $this->comment->status);
        self::assertSame('flagged', $this->reviews->find($message->commentId)->getState());
    }

    #[DataProvider('manualDecisions')]
    public function testHumanModerationResolvesACompletedFlagWithoutErasingItsReason(string $status): void
    {
        $message = $this->request();
        $this->classification = static fn () => new AssessmentResult(true, ['spam'], 'Unrelated promotional links.');
        ($this->handler)($message);
        self::assertSame('flagged', $this->reviews->find($message->commentId)->getState());

        $this->reviews->moderated(new CommentModerated($message->commentId, 2, 'pending' === $status ? 'approved' : 'pending', $status));

        $assessment = $this->reviews->find($message->commentId);
        self::assertSame('dismissed', $assessment->getState());
        self::assertSame('Unrelated promotional links.', $assessment->getReason());
        self::assertSame(['spam'], $assessment->getCategories());
        self::assertSame(0, $this->reviews->counts()['flagged']);
        self::assertSame(1, $this->calls);
    }

    public static function manualDecisions(): iterable
    {
        yield 'approve' => ['approved'];
        yield 'move to Pending' => ['pending'];
        yield 'mark spam' => ['spam'];
        yield 'move to Trash' => ['trash'];
    }

    public function testHumanModerationCanResolveAnExistingFlagWhileThePluginIsDisabled(): void
    {
        $message = $this->request();
        $this->classification = static fn () => new AssessmentResult(true, ['spam'], 'Unrelated promotional links.');
        ($this->handler)($message);
        $this->plugin = $this->pluginView(false, 2);

        $this->reviews->moderated(new CommentModerated($message->commentId, 2, 'approved', 'pending'));

        self::assertSame('dismissed', $this->reviews->find($message->commentId)->getState());
        self::assertSame(1, $this->calls);
        self::assertCount(1, $this->queued);
    }

    public function testClearAssessmentNeverAutomaticallyApprovesAPendingComment(): void
    {
        $this->comment = new CommentSnapshot($this->comment->id, $this->comment->postId, 'Constructive feedback.', 'pending', 1);
        $this->plugin = $this->pluginView(action: 'hold');
        $message = $this->request();
        $this->classification = static fn () => new AssessmentResult(false, [], 'No issues flagged.');
        ($this->handler)($message);
        self::assertSame('clear', $this->reviews->find($message->commentId)->getState());
        self::assertSame('pending', $this->comment->status);
        self::assertFalse($this->held);
    }

    #[DataProvider('invalidatedChecks')]
    public function testChangedOrDisabledWorkDoesNotCallTheProvider(string $change): void
    {
        $message = $this->request();
        if ('disabled' === $change) {
            $this->plugin = $this->pluginView(false, 2);
        } elseif ('settings' === $change) {
            $this->plugin = $this->pluginView(true, 2);
        } elseif ('deleted' === $change) {
            $this->comment = null;
        } else {
            $this->comment = new CommentSnapshot($this->comment->id, $this->comment->postId, $this->comment->body, 'pending', 2);
        }
        ($this->handler)($message);
        self::assertSame('skipped', $this->reviews->find($message->commentId)->getState());
        self::assertSame(0, $this->calls);
        self::assertFalse($this->held);
    }

    public static function invalidatedChecks(): iterable
    {
        yield 'disabled' => ['disabled'];
        yield 'settings changed' => ['settings'];
        yield 'comment deleted' => ['deleted'];
        yield 'human moderation' => ['moderated'];
    }

    #[DataProvider('inFlightChanges')]
    public function testInFlightResultsNeverOverrideNewerManualDecisions(string $change): void
    {
        $this->plugin = $this->pluginView(action: 'hold');
        $message = $this->request();
        $this->classification = function () use ($change): AssessmentResult {
            if ('dismissed' === $change) {
                $this->reviews->dismiss($this->comment->id);
            } elseif ('disabled' === $change) {
                $this->plugin = $this->pluginView(false, 2, 'hold');
            } elseif ('settings' === $change) {
                $this->plugin = $this->pluginView(true, 2, 'hold');
            } elseif ('requeued' === $change) {
                $this->reviews->queue($this->comment->id);
            } else {
                $this->comment = new CommentSnapshot($this->comment->id, $this->comment->postId, $this->comment->body, 'approved', 2);
                $this->reviews->moderated(new CommentModerated($this->comment->id, 2, 'pending', 'approved'));
            }

            return new AssessmentResult(true, ['spam'], 'This old response must not hold the comment.');
        };
        ($this->handler)($message);
        self::assertFalse($this->held);
        self::assertSame('approved', $this->comment->status);
        self::assertSame(1, $this->calls);
        self::assertSame(match ($change) {
            'dismissed' => 'dismissed',
            'requeued' => 'queued',
            default => 'skipped',
        }, $this->reviews->find($message->commentId)->getState());
    }

    public static function inFlightChanges(): iterable
    {
        yield 'dismissed' => ['dismissed'];
        yield 'disabled' => ['disabled'];
        yield 'settings changed' => ['settings'];
        yield 'newer check' => ['requeued'];
        yield 'human approval' => ['moderated'];
    }

    public function testMissingCredentialsAreVisibleFailuresWithoutAQueuedNetworkCall(): void
    {
        $this->key = null;
        $this->reviews->queue($this->comment->id);
        self::assertSame([], $this->queued);
        self::assertSame('failed', $this->reviews->find($this->comment->id)->getState());
        self::assertSame('approved', $this->comment->status);
    }

    public function testProviderFailuresAreSanitizedAndAnExplicitRetryCreatesANewAttempt(): void
    {
        $message = $this->request();
        $this->classification = fn () => throw new \RuntimeException('Authorization: Bearer '.$this->key);
        try {
            ($this->handler)($message);
            self::fail('Provider errors must be retried by the worker.');
        } catch (\RuntimeException $error) {
            self::assertSame('AI moderation provider check failed.', $error->getMessage());
            self::assertNull($error->getPrevious());
        }
        $saved = $this->reviews->find($message->commentId);
        self::assertSame('failed', $saved->getState());
        self::assertStringNotContainsString($this->key, $saved->getReason());
        $this->reviews->queue($message->commentId);
        self::assertNotSame($message->generation, $this->queued[1]->generation);
        ($this->handler)($message);
        self::assertSame('queued', $this->reviews->find($message->commentId)->getState());
        self::assertSame(1, $this->calls);
    }

    public function testTransportFailuresRollBackTheAssessmentInsteadOfLosingTheCheck(): void
    {
        $this->transportFails = true;
        try {
            $this->request();
            self::fail('A failed enqueue must not leave an assessment without a job.');
        } catch (\RuntimeException $error) {
            self::assertSame('Queue unavailable.', $error->getMessage());
        }
        self::assertSame(0, $this->assessments->count());
        self::assertSame([], $this->queued);
    }

    public function testHourlyLimitIsAnExplicitFailureAndNeverCallsTheProvider(): void
    {
        self::assertTrue($this->limiter->create('site')->consume(1000)->isAccepted());
        $message = $this->request();
        ($this->handler)($message);
        self::assertSame(0, $this->calls);
        $assessment = $this->reviews->find($message->commentId);
        self::assertSame('failed', $assessment->getState());
        self::assertStringContainsString('hourly moderation limit', $assessment->getReason());
        self::assertSame('approved', $this->comment->status);
    }

    public function testOverlappingReviewWritesCannotOverwriteADismissal(): void
    {
        $message = $this->request();
        $stale = $this->assessments->find($message->commentId);
        $second = new EntityManager($this->em->getConnection(), $this->em->getConfiguration());
        try {
            $repository = new DoctrineAssessmentRepository($second);
            $current = $repository->find($message->commentId);
            $current->dismiss();
            $repository->save($current);
            $stale->complete(true, ['spam'], 'This stale result must not overwrite a dismissal.');
            try {
                $this->assessments->save($stale);
                self::fail('A stale review must not overwrite a newer manual action.');
            } catch (AssessmentConflict) {
            }
            $second->refresh($current);
            self::assertSame('dismissed', $current->getState());
        } finally {
            $second->close();
        }
    }

    #[DataProvider('reviewActions')]
    public function testStaleReviewFormsCannotReplaceOrDismissANewerAssessment(string $action): void
    {
        $message = $this->request();
        $oldVersion = $this->reviews->find($message->commentId)->getVersion();
        ($this->handler)($message);
        $completed = $this->reviews->find($message->commentId);
        self::assertSame('clear', $completed->getState());
        self::assertGreaterThan($oldVersion, $completed->getVersion());

        try {
            $this->reviews->{$action}($message->commentId, $oldVersion);
            self::fail('A stale form cannot overwrite a newer completed assessment.');
        } catch (AssessmentConflict) {
        }

        self::assertSame('clear', $this->reviews->find($message->commentId)->getState());
        self::assertSame($message->generation, $this->reviews->find($message->commentId)->getGeneration());
        self::assertCount(1, $this->queued);
    }

    public static function reviewActions(): iterable
    {
        yield 'retry' => ['queue'];
        yield 'dismiss' => ['dismiss'];
    }

    public function testDisabledPluginPreservesExistingAssessmentsAndDoesNotQueueNewComments(): void
    {
        $message = $this->request();
        $this->reviews->dismiss($message->commentId);
        $this->plugin = $this->pluginView(false, 2);
        $this->reviews->submitted(new CommentSubmitted($this->comment->id, 1));
        self::assertCount(1, $this->queued);
        self::assertSame('dismissed', $this->reviews->find($message->commentId)->getState());
        self::assertSame(1, $this->reviews->list('all')->total);
    }
}
