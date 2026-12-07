<?php

declare(strict_types=1);

namespace App\Tests\Comments\Functional;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Comments\Application\CommentQueries;
use Cms89\Cms\Comments\Application\ManageCommentSettings;
use Cms89\Cms\Identity\Application\ManageUsers;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class CommentFloodProtectionTest extends WebTestCase
{
    private KernelBrowser $browser;
    private string $postId;

    protected function setUp(): void
    {
        $this->browser = self::createClient();
        $this->browser->setServerParameter('REMOTE_ADDR', '2001:db8::'.bin2hex(random_bytes(2)));
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
        $users = self::getContainer()->get(ManageUsers::class);
        $users->create('reader-flood@example.test', 'test-password-123', 'user', 'A reader', 'flood-reader');
        $users->create('other-flood@example.test', 'test-password-123', 'user', 'Another reader', 'flood-other');
        $posts = self::getContainer()->get(PostEditor::class);
        $post = $posts->save(bin2hex(random_bytes(16)), 0, 'A conversation', 'flood-story', [
            'version' => 1, 'type' => 'doc', 'content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'A published story.']]]],
        ]);
        $posts->publish($post->id, $post->version);
        $this->postId = $post->id;
    }

    private function configure(array $protection): void
    {
        $settings = self::getContainer()->get(ManageCommentSettings::class);
        $current = $settings->get();
        $settings->configure($current->requireApproval, $current->version, $protection);
    }

    private function login(string $account = 'reader'): void
    {
        $this->browser->request('GET', '/login');
        $this->browser->submitForm('Sign in', ['_username' => $account.'-flood@example.test', '_password' => 'test-password-123']);
        self::assertResponseRedirects();
    }

    private function submit(string $body): void
    {
        $this->browser->request('GET', '/blog/flood-story');
        $this->browser->submitForm('Submit comment', ['comment[body]' => $body]);
    }

    public function testDefaultCooldownReturnsActualWaitAndPreservesTheNextComment(): void
    {
        $this->login();
        $this->submit('My first comment.');
        self::assertResponseRedirects('/blog/flood-story#comments', 303);
        $this->submit('Please keep my next comment.');
        self::assertResponseStatusCodeSame(429);
        $retry = (int) $this->browser->getResponse()->headers->get('Retry-After');
        self::assertGreaterThan(0, $retry);
        self::assertLessThanOrEqual(10, $retry);
        self::assertSelectorTextContains('#comments [role="alert"]', 'too quickly');
        self::assertSelectorTextContains('textarea[name="comment[body]"]', 'Please keep my next comment.');
        self::assertSelectorTextContains('.pending-comments', 'My first comment.');
        self::assertSame(1, self::getContainer()->get(CommentQueries::class)->counts()['all']);
    }

    public function testRepeatedPlainTextWithEquivalentFormNewlinesIsNotSavedTwice(): void
    {
        $this->configure(['cooldownSeconds' => 0]);
        $this->login();
        $this->submit("  One response.\r\nAnother line.  ");
        self::assertResponseRedirects('/blog/flood-story#comments', 303);
        $this->submit("One response.\nAnother line.");
        self::assertResponseStatusCodeSame(429);
        self::assertSelectorTextContains('#comments [role="alert"]', 'already been received');
        self::assertSelectorTextContains('textarea[name="comment[body]"]', 'Another line.');
        self::assertGreaterThan(590, (int) $this->browser->getResponse()->headers->get('Retry-After'));
        self::assertSame(1, self::getContainer()->get(CommentQueries::class)->counts()['all']);
        $this->submit('A different response.');
        self::assertResponseRedirects('/blog/flood-story#comments', 303);
        self::assertSame(2, self::getContainer()->get(CommentQueries::class)->counts()['all']);
    }

    public function testHourlyAccountBudgetBlocksSustainedPostingWithAnHonestLongWait(): void
    {
        $this->configure(['cooldownSeconds' => 0, 'minuteLimit' => 2, 'hourlyLimit' => 2, 'duplicateWindowSeconds' => 0]);
        $this->login();
        $this->submit('One.');
        self::assertResponseRedirects('/blog/flood-story#comments', 303);
        $this->submit('Two.');
        self::assertResponseRedirects('/blog/flood-story#comments', 303);
        $this->submit('Three remains in the form.');
        self::assertResponseStatusCodeSame(429);
        self::assertGreaterThan(3500, (int) $this->browser->getResponse()->headers->get('Retry-After'));
        self::assertSelectorTextContains('#comments [role="alert"]', 'hour');
        self::assertSelectorTextContains('textarea[name="comment[body]"]', 'Three remains in the form.');
        self::assertSame(2, self::getContainer()->get(CommentQueries::class)->counts()['all']);
    }

    public function testNetworkQuotaCombinesAccountsAndIgnoresUntrustedForwardedAddressHeaders(): void
    {
        $this->configure(['cooldownSeconds' => 0, 'minuteLimit' => 10, 'hourlyLimit' => 10, 'ipMinuteLimit' => 10, 'ipHourlyLimit' => 10, 'duplicateWindowSeconds' => 0]);
        $this->login();
        for ($index = 0; $index < 10; ++$index) {
            $this->submit('Shared network response '.$index);
            self::assertResponseRedirects('/blog/flood-story#comments', 303);
        }
        $this->browser->restart();
        $this->login('other');
        $this->browser->setServerParameter('HTTP_X_FORWARDED_FOR', '192.0.2.99');
        $this->submit('Another account cannot bypass this network quota.');
        self::assertResponseStatusCodeSame(429);
        self::assertSelectorTextContains('#comments [role="alert"]', 'this network');
        self::assertSelectorTextContains('textarea[name="comment[body]"]', 'Another account cannot bypass');
        self::assertSame(10, self::getContainer()->get(CommentQueries::class)->counts()['all']);
    }
}
