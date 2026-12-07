<?php

declare(strict_types=1);

namespace App\Tests\Publishing;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Blog\Contracts\PostEditor;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Identity\Domain\User;
use Cms89\Cms\Identity\Domain\UserRepository;
use Cms89\Cms\Identity\Infrastructure\Security\SecurityUser;
use Cms89\Cms\Publishing\Contracts\PublicationQueue;
use Cms89\Cms\Publishing\Domain\PublicationRepository;
use Cms89\Cms\Publishing\Domain\ScheduledPublication;
use Doctrine\DBAL\Connection;
use Doctrine\ORM\EntityManagerInterface;
use PHPUnit\Framework\Attributes\Group;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\Clock\Clock;
use Symfony\Component\Clock\MockClock;

#[Group('database')]
final class PublicationQueueTest extends WebTestCase
{
    public function testTheQueuePaginatesAndPromotesSchedulesNeedingAttention(): void
    {
        $previousClock = Clock::get();
        $clock = new MockClock('2030-01-01 12:00:00 UTC');
        Clock::set($clock);

        try {
            $browser = self::createClient();
            $container = self::getContainer();
            TestDatabase::reset($container->get(EntityManagerInterface::class));
            $user = new User('publisher@example.test', 'unused-hash', 'editor');
            $container->get(UserRepository::class)->save($user);
            $browser->loginUser(new SecurityUser($user));

            $document = ['version' => 1, 'type' => 'doc', 'content' => [
                ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Private body never needed by the queue.']]],
            ]];
            $page = $container->get(PageEditor::class)->save(bin2hex(random_bytes(16)), 0, 'Current page draft', 'current-page-draft', $document);
            $posts = $container->get(PostEditor::class);
            $post = $posts->save(bin2hex(random_bytes(16)), 0, 'Post draft', 'post-draft', $document);
            $records = $container->get(PublicationRepository::class);
            $records->saveSchedule(new ScheduledPublication('page', $page->id, 'Due page snapshot', $page->version, ['document' => $document], $clock->now()));
            $failed = new ScheduledPublication('post', $post->id, 'Failed post snapshot', $post->version, ['document' => $document], $clock->now()->modify('+3 hours'));
            $failed->fail('This address is already in use.');
            $records->saveSchedule($failed);
            $paused = new ScheduledPublication('post', bin2hex(random_bytes(16)), 'Paused after restore', 1, ['document' => $document], $clock->now()->modify('+4 hours'));
            $records->saveSchedule($paused);
            // Only a backup restore pauses schedules, by rewriting the stored rows.
            $container->get(Connection::class)->update('publishing_schedules', ['status' => 'paused'], ['id' => $paused->id]);

            for ($index = 1; $index <= 18; ++$index) {
                $item = $posts->save(bin2hex(random_bytes(16)), 0, 'Upcoming '.$index, 'upcoming-'.$index, $document);
                $records->saveSchedule(new ScheduledPublication('post', $item->id, $item->title, $item->version, ['document' => $document], $clock->now()->modify('+'.$index.' minutes')));
            }

            $queue = $container->get(PublicationQueue::class);
            self::assertEquals([
                'title' => 'Due page snapshot',
                'type' => 'page',
                'id' => $page->id,
                'at' => $clock->now(),
                'status' => 'due',
                'error' => null,
            ], $queue->list(1)[0]);
            self::assertSame(['Upcoming 1', 'Upcoming 2'], array_column($queue->list(2, 3), 'title'));

            $first = $browser->request('GET', '/admin/publishing');
            self::assertResponseIsSuccessful();
            self::assertSame(['Needs attention', 'Upcoming'], $first->filter('.publication-queue h2')->each(static fn ($heading) => $heading->text()));
            self::assertSelectorCount(20, '.publication-queue__row');
            self::assertSelectorExists(sprintf('.publication-queue__row a[href="/admin/editor/pages/%s?back%%5Bfrom%%5D=publishing#publication"]', $page->id));
            self::assertSelectorExists(sprintf('.publication-queue__row a[href="/admin/editor/posts/%s?back%%5Bfrom%%5D=publishing#publication"]', $post->id));
            self::assertSelectorTextContains('.publication-queue', 'This address is already in use.');
            self::assertStringNotContainsString('Private body never needed by the queue.', $browser->getResponse()->getContent());
            self::assertSelectorExists('details.publication-queue__help:not([open]) summary');

            $browser->clickLink('Next page');
            self::assertResponseIsSuccessful();
            self::assertSelectorCount(1, '.publication-queue__row');
            self::assertSelectorTextContains('.publication-queue__row', 'Upcoming 18');
            self::assertSelectorExists('a[rel="prev"][href="/admin/publishing"]');
            self::assertSelectorNotExists('a[rel="next"]');
            $browser->clickLink('Upcoming 18');
            self::assertResponseIsSuccessful();
            self::assertSelectorExists('.breadcrumbs a[href="/admin/publishing?page=2"]');
            $id = $queue->list(1, 20)[0]['id'];
            $browser->request('GET', '/admin/history/post/'.$id, ['back' => ['from' => 'publishing', 'page' => 2]]);
            self::assertResponseIsSuccessful();
            self::assertSelectorExists('.back-link[href="/admin/editor/posts/'.$id.'?back%5Bfrom%5D=publishing&back%5Bpage%5D=2#publication"]');
        } finally {
            Clock::set($previousClock);
        }
    }
}
