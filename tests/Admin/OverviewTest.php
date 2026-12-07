<?php

declare(strict_types=1);

namespace App\Tests\Admin;

use App\Tests\Support\TestDatabase;
use Cms89\AiModeration\Application\AssessmentResult;
use Cms89\AiModeration\Application\CommentClassifier;
use Cms89\AiModeration\Application\ProviderCredentials;
use Cms89\AiModeration\Application\ReviewComments;
use Cms89\AiModeration\Domain\Assessment;
use Cms89\AiModeration\Domain\AssessmentRepository;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Comments\Application\ManageCommentSettings;
use Cms89\Cms\Comments\Application\SubmitComment;
use Cms89\Cms\Comments\Contracts\CommentModeration;
use Cms89\Cms\Comments\Domain\Comment;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Identity\Application\ManageUsers;
use Cms89\Cms\Plugins\Contracts\PluginManager;
use Cms89\Cms\Publishing\Contracts\PublicationWorkflow;
use Cms89\Cms\Site\Contracts\SiteConfiguration;
use Cms89\ContactForm\Domain\Submission;
use Cms89\ContactForm\Domain\SubmissionRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class OverviewTest extends WebTestCase
{
    private KernelBrowser $browser;
    private EntityManagerInterface $em;
    private string $postId;
    private string $readerId;
    private string $flaggedId;
    private string $failedId;
    private string $messageId;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->disableReboot();
        $this->browser->setServerParameter('REMOTE_ADDR', '2001:db8::'.bin2hex(random_bytes(2)));
        $container = self::getContainer();
        $this->em = $container->get(EntityManagerInterface::class);
        TestDatabase::reset($this->em);
        $credentials = $this->createStub(ProviderCredentials::class);
        $credentials->method('get')->willReturn('private-overview-test-key');
        $credentials->method('has')->willReturn(true);
        $classifier = $this->createStub(CommentClassifier::class);
        $classifier->method('classify')->willReturn(new AssessmentResult(true, ['spam'], 'An unrelated promotional link.'));
        $container->set(ProviderCredentials::class, $credentials);
        $container->set(CommentClassifier::class, $classifier);

        $users = $container->get(ManageUsers::class);
        $users->create('overview-admin@example.test', 'test-password-123', 'admin');
        $users->create('overview-editor@example.test', 'test-password-123', 'editor');
        $this->readerId = $users->create('overview-reader@example.test', 'test-password-123', 'user', 'Reader', 'overview-reader')->id;
        $posts = $container->get(PostEditor::class);
        $post = $posts->save(bin2hex(random_bytes(16)), 0, 'Overview conversation', 'overview-story', [
            'version' => 1, 'type' => 'doc', 'content' => [
                ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'A published story.']]],
            ],
        ]);
        $posts->publish($post->id, $post->version);
        $this->postId = $post->id;
        $submit = $container->get(SubmitComment::class);
        $submit($post->id, $this->readerId, 'overview-reader', 'A private comment awaiting approval.');
        $container->get(ManageCommentSettings::class)->configure(false, 0);
        $flagged = $submit($post->id, $this->readerId, 'overview-reader', 'A comment to review for an unrelated promotion.');
        $failed = $submit($post->id, $this->readerId, 'overview-reader', 'A comment whose automatic check failed.');
        $this->flaggedId = $flagged->id;
        $this->failedId = $failed->id;
        $plugins = $container->get(PluginManager::class);
        $plugins->enable('ai-moderation', $plugins->get('ai-moderation')->version);
        $plugin = $plugins->get('ai-moderation');
        $assessments = $container->get(AssessmentRepository::class);
        $assessment = new Assessment($flagged->id, $flagged->version, $plugin->version, 'openai', 'gpt-4o-mini', hash('sha256', $flagged->body));
        $assessment->complete(true, ['spam'], 'An unrelated promotional link.');
        $assessments->save($assessment);
        $assessment = new Assessment($failed->id, $failed->version, $plugin->version, 'openai', 'gpt-4o-mini', hash('sha256', $failed->body));
        $assessment->fail('The provider could not complete this check.');
        $assessments->save($assessment);
        $submission = new Submission('A private sender', 'private-inbox@example.test', 'A private message that must stay out of navigation.');
        $container->get(SubmissionRepository::class)->save($submission);
        $this->messageId = $submission->getId();
    }

    public function testOverviewAndGlobalNavigationLinkDirectlyToEveryActionableQueue(): void
    {
        $this->login('admin');
        self::assertResponseRedirects('/admin');
        $this->browser->followRedirect();
        self::assertResponseIsSuccessful();
        self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('private'));
        self::assertTrue($this->browser->getResponse()->headers->hasCacheControlDirective('no-store'));
        self::assertSelectorTextContains('h1', 'Overview');
        self::assertSelectorCount(2, '.attention-card');
        foreach (['comments.review' => '3', 'contact-form.unread' => '1'] as $id => $count) {
            self::assertSelectorTextContains('.attention-card[data-attention-id="'.$id.'"] .attention-card-count', $count);
            self::assertSelectorExists('[data-review-menu] a[data-attention-id="'.$id.'"]');
        }
        self::assertSelectorTextContains('[data-review-menu] summary', '2 queues');
        self::assertSelectorExists('.attention-card[href="/admin/comments?status=review"]');
        self::assertSelectorExists('.attention-card[href="/admin/plugins/contact-form/inbox?status=unread"]');
        self::assertSelectorTextContains('.sidebar a[href="/admin/comments"] .sidebar-count', '3');
        self::assertSelectorNotExists('.sidebar a[href="/admin/plugins/ai-moderation/reviews?filter=flagged"] .sidebar-count');
        self::assertStringNotContainsString('private-inbox@example.test', (string) $this->browser->getResponse()->getContent());
        self::assertStringNotContainsString('A private comment awaiting approval.', (string) $this->browser->getResponse()->getContent());

        $this->browser->request('GET', '/admin/plugins');
        self::assertSelectorCount(0, '[data-plugin-id="ai-moderation"] .plugin-review-link');
        self::assertSelectorExists('[data-plugin-id="contact-form"] .plugin-review-link[href="/admin/plugins/contact-form/inbox?status=unread"]');
        $this->browser->request('GET', '/admin/pages');
        self::assertSelectorTextContains('[data-review-menu] summary', '2 queues');
        $this->browser->request('GET', '/admin/plugins/contact-form/inbox?status=unread');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('body', 'A private sender');
    }

    public function testHumanModerationAndReadingMessagesClearTheirAttentionIndicators(): void
    {
        $this->login('admin');
        $this->browser->request('GET', '/admin/comments?id='.$this->flaggedId.'&status=all');
        $this->browser->submitForm('Spam');
        self::assertResponseRedirects(null, 303);
        self::assertSame('dismissed', self::getContainer()->get(ReviewComments::class)->find($this->flaggedId)->getState());
        self::assertSame('An unrelated promotional link.', self::getContainer()->get(ReviewComments::class)->find($this->flaggedId)->getReason());

        $this->browser->request('GET', '/admin');
        self::assertSelectorTextContains('.attention-card[data-attention-id="comments.review"] .attention-card-count', '2');
        self::assertSelectorNotExists('[data-attention-id^="ai-moderation."]');
        $this->browser->request('GET', '/admin/plugins/contact-form/inbox/'.$this->messageId);
        $this->browser->submitForm('Mark as read');
        self::assertResponseRedirects('/admin/plugins/contact-form/inbox/'.$this->messageId, 303);
        $this->browser->request('GET', '/admin');
        self::assertSelectorNotExists('.attention-card[data-attention-id="contact-form.unread"]');
        self::assertSelectorTextContains('[data-review-menu] summary', '1 queue');
    }

    public function testAutomaticHoldKeepsTheAiFlagUntilAnAdministratorReviewsTheComment(): void
    {
        // Existing review fixtures predate the fresh public comment below.
        foreach ($this->em->getRepository(Comment::class)->findAll() as $existing) {
            (new \ReflectionProperty(Comment::class, 'createdAt'))->setValue($existing, new \DateTimeImmutable('-1 minute'));
        }
        $this->em->flush();
        $plugins = self::getContainer()->get(PluginManager::class);
        $plugin = $plugins->get('ai-moderation');
        $plugins->configure('ai-moderation', $plugin->version, [...$plugin->settings, 'processing' => 'request', 'action' => 'hold']);
        $this->login('reader');
        $this->browser->request('GET', '/blog/overview-story');
        $this->browser->submitForm('Submit comment', ['comment[body]' => 'A fresh automatic hold for moderator review.']);
        self::assertResponseRedirects('/blog/overview-story#comments', 303);
        $id = $this->em->getConnection()->fetchOne('SELECT id FROM blog_comments WHERE body = ?', ['A fresh automatic hold for moderator review.']);
        self::assertIsString($id);
        self::assertSame('pending', self::getContainer()->get(CommentModeration::class)->get($id)->status);
        self::assertSame('flagged', self::getContainer()->get(ReviewComments::class)->find($id)->getState());

        $this->browser->restart();
        $this->login('admin');
        $this->browser->request('GET', '/admin');
        self::assertSelectorTextContains('.attention-card[data-attention-id="comments.review"] .attention-card-count', '4');
        self::assertSelectorCount(1, '[data-review-menu] a[data-attention-id="comments.review"]');
        $this->browser->request('GET', '/admin/comments?id='.$id.'&status=all');
        $this->browser->submitForm('Approve');
        self::assertResponseRedirects(null, 303);
        $this->browser->request('GET', '/admin');
        self::assertSelectorTextContains('.attention-card[data-attention-id="comments.review"] .attention-card-count', '3');
        self::assertSame('dismissed', self::getContainer()->get(ReviewComments::class)->find($id)->getState());
    }

    public function testDisabledPluginsKeepTheirSavedReviewQueuesVisible(): void
    {
        $plugins = self::getContainer()->get(PluginManager::class);
        $plugins->disable('ai-moderation', $plugins->get('ai-moderation')->version);
        $this->login('admin');
        $this->browser->request('GET', '/admin');
        self::assertSelectorTextContains('.attention-card[data-attention-id="comments.review"] .attention-card-count', '3');
        self::assertSelectorNotExists('[data-attention-id^="ai-moderation."]');
        self::assertSelectorTextContains('.attention-card[data-attention-id="contact-form.unread"]', 'Plugin disabled.');
    }

    public function testEditorsVisitorsAndPublicPagesDoNotExposeAdministrativeReviewCounts(): void
    {
        $this->browser->request('GET', '/blog/overview-story');
        self::assertResponseIsSuccessful();
        self::assertSelectorNotExists('[data-review-menu]');
        $this->login('editor');
        self::assertResponseRedirects('/admin');
        $this->browser->followRedirect();
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('h1', 'Overview');
        self::assertSelectorNotExists('[data-review-menu]');
        self::assertSelectorNotExists('.attention-card');
        self::assertSelectorNotExists('#overview-review-title');
        self::assertSelectorNotExists('#desk-homepage-title');
        self::assertSelectorExists('.desk-panel-footer a[href="/admin/posts"]');
        $this->browser->request('GET', '/admin/pages');
        self::assertSelectorNotExists('main a[href="/admin/site/navigation#homepage"]');
        $this->browser->restart();
        $this->login('reader');
        self::assertResponseRedirects('/');
        $this->browser->request('GET', '/admin');
        self::assertResponseStatusCodeSame(403);
        $this->browser->request('GET', '/blog/overview-story');
        self::assertSelectorNotExists('[data-review-menu]');
        self::assertStringNotContainsString('private-inbox@example.test', (string) $this->browser->getResponse()->getContent());
        $this->browser->restart();
        $this->login('admin');
        $this->browser->request('GET', '/blog/overview-story');
        self::assertResponseIsSuccessful();
        self::assertSelectorNotExists('[data-review-menu]');
    }

    public function testExplicitLoginReturnDestinationStillTakesPrecedenceOverOverview(): void
    {
        $this->browser->request('GET', '/admin/posts');
        self::assertResponseRedirects('http://localhost/login');
        $this->browser->followRedirect();
        $this->browser->submitForm('Sign in', [
            '_username' => 'overview-admin@example.test', '_password' => 'test-password-123',
        ]);
        self::assertResponseRedirects('/admin/posts');
    }

    public function testOverviewCombinesDraftsAndLiveEditsWithThePublishingQueue(): void
    {
        $container = self::getContainer();
        $pages = $container->get(PageEditor::class);
        $posts = $container->get(PostEditor::class);
        $document = ['type' => 'doc', 'version' => 1, 'content' => [
            ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Workspace content.']]],
        ]];
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'A new field guide', 'field-guide', $document);
        $post = $posts->save(bin2hex(random_bytes(16)), 0, 'A live dispatch', 'live-dispatch', $document);
        $post = $posts->publish($post->id, $post->version);
        $post = $posts->save($post->id, $post->version, 'An edited dispatch', 'live-dispatch', $document);
        $nextYear = new \DateTimeImmutable('+1 year', new \DateTimeZone('UTC'));
        $container->get(PublicationWorkflow::class)->schedule('post', $post->id, $post->version, $nextYear);

        $this->login('editor');
        $this->browser->request('GET', '/admin');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('section[aria-labelledby="desk-activity-title"]', 'A new field guide');
        self::assertSelectorTextContains('section[aria-labelledby="desk-activity-title"]', 'Unpublished changes');
        self::assertSelectorTextContains('section[aria-labelledby="desk-publishing-title"]', 'An edited dispatch');
        self::assertSelectorTextSame('.desk-calendar small', $nextYear->format('Y'));
        self::assertSelectorExists('[aria-labelledby="desk-publishing-title"] a[href="/admin/editor/posts/'.$post->id.'?back%5Bfrom%5D=overview#publication"]');

        $this->browser->request('GET', '/admin?view=drafts');
        self::assertResponseIsSuccessful();
        self::assertSelectorTextContains('section[aria-labelledby="desk-activity-title"]', 'A new field guide');
        self::assertSelectorTextNotContains('section[aria-labelledby="desk-activity-title"]', 'An edited dispatch');
        self::assertSelectorExists('.desk-filters a[href="/admin?view=drafts#desk-activity-title"][aria-current="page"]');

        $this->browser->request('GET', '/admin/publishing');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(1, '.sidebar [aria-current="page"]');
        // Scheduled publications open from the Overview, which stays selected in the menu.
        self::assertSelectorExists('.sidebar a[href="/admin"][aria-current="page"]');
        self::assertSelectorNotExists('.sidebar a[href="/admin/publishing"]');
        self::assertSelectorTextContains('.breadcrumbs', 'Scheduled');
    }

    public function testDashboardTotalsAndLibraryLinksIncludeWorkBeyondTheSixRecentEdits(): void
    {
        $posts = self::getContainer()->get(PostEditor::class);
        for ($i = 1; $i <= 7; ++$i) {
            $posts->save(bin2hex(random_bytes(16)), 0, 'Field note '.$i, 'field-note-'.$i, [
                'type' => 'doc', 'version' => 1, 'content' => [['type' => 'paragraph']],
            ]);
        }
        $this->login('editor');
        $crawler = $this->browser->followRedirect();
        self::assertSelectorCount(6, '.desk-activity li');
        self::assertSelectorTextSame('.desk-library[href="/admin/posts"] .desk-library-count', '8');
        $drafts = $crawler->filter('.desk-filters a[href*="view=drafts"]');
        self::assertSame('Drafts 7', $drafts->text());

        $crawler = $this->browser->click($drafts->link());
        self::assertSelectorCount(6, '.desk-activity li');
        self::assertSelectorTextSame('.desk-library[href="/admin/posts?status=draft"] .desk-library-count', '7');
        $this->browser->click($crawler->filter('.desk-library[href="/admin/posts?status=draft"]')->link());
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('[data-library-filter="draft"][aria-current="page"]');
        self::assertSelectorCount(7, '[data-library-results] tbody tr');
    }

    public function testRecentEditsUseTheSiteTimeZoneWhenPhpStoresLocalTimes(): void
    {
        $original = date_default_timezone_get();
        date_default_timezone_set('America/Los_Angeles');
        try {
            $site = self::getContainer()->get(SiteConfiguration::class);
            $settings = $site->get();
            $site->saveIdentity($settings->version, [...$settings->identity, 'timezone' => 'Europe/Paris']);
            $page = self::getContainer()->get(PageEditor::class)->save(bin2hex(random_bytes(16)), 0, 'Local time', 'local-time', [
                'type' => 'doc', 'version' => 1, 'content' => [['type' => 'paragraph']],
            ]);
            $this->login('editor');
            $crawler = $this->browser->followRedirect();
            $date = $crawler->filter('.desk-activity-row[href^="/admin/editor/pages/'.$page->id.'?"] time');
            $paris = new \DateTimeImmutable($page->updatedAt)->setTimezone(new \DateTimeZone('Europe/Paris'));
            self::assertSame($paris->format('c'), $date->attr('datetime'));
            self::assertSame($paris->format('M j, Y · H:i'), $date->text());
        } finally {
            date_default_timezone_set($original);
        }
    }

    public function testHomepageHandoffReflectsTheLiveAndUnpublishedSelection(): void
    {
        $container = self::getContainer();
        $pages = $container->get(PageEditor::class);
        $site = $container->get(SiteConfiguration::class);
        $page = $pages->save(bin2hex(random_bytes(16)), 0, 'Welcome page', 'welcome', [
            'version' => 1, 'type' => 'doc', 'content' => [
                ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Welcome to our site.']]],
            ],
        ]);
        $page = $pages->publish($page->id, $page->version);
        $this->login('admin');

        $this->browser->request('GET', '/admin');
        self::assertResponseIsSuccessful();
        self::assertSelectorExists('[aria-labelledby="desk-homepage-title"] a[href="/admin/site/navigation#homepage"]');
        $this->browser->request('GET', '/admin/pages');
        self::assertSelectorExists('main a[href="/admin/site/navigation#homepage"]');
        self::assertSelectorExists('main a[href="/welcome"][aria-label="View Welcome page"]');
        self::assertSelectorTextContains('main .row-actions a[href="/admin/editor/pages/'.$page->id.'"][aria-label="Edit Welcome page"]', 'Edit');

        $settings = $site->get();
        $site->save($settings->version, $page->id, $settings->items);
        $this->browser->request('GET', '/admin');
        self::assertSelectorNotExists('#desk-homepage-title');
        $this->browser->request('GET', '/admin/pages?q=welcome', server: ['HTTP_X_REQUESTED_WITH' => 'XMLHttpRequest']);
        self::assertResponseIsSuccessful();
        self::assertSelectorTextSame('.content-library-title .badge', 'Homepage');
        self::assertSelectorExists('[data-library-results] a[href="/"][aria-label="View Welcome page"]');

        $pages->unpublish($page->id, $page->version);
        $this->browser->request('GET', '/admin');
        self::assertSelectorExists('[aria-labelledby="desk-homepage-title"] a[href="/admin/pages?status=draft"]');
        $this->browser->request('GET', '/admin/pages?q=welcome');
        self::assertSelectorTextSame('.content-library-title .badge', 'Selected homepage');
        self::assertSelectorNotExists('main a[aria-label="View Welcome page"]');
    }

    private function login(string $role): void
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', [
            '_username' => 'overview-'.$role.'@example.test', '_password' => 'test-password-123',
        ]);
        self::assertResponseRedirects();
    }
}
