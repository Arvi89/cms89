<?php

declare(strict_types=1);

namespace App\Tests\Publishing;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Content\Contracts\PageEditor;
use Cms89\Cms\Publishing\Application\ManagePublications;
use Cms89\Cms\Publishing\Contracts\PublicationWorkflow;
use Cms89\Cms\Publishing\UI\Http\PublishDueOnRequests;
use Doctrine\ORM\EntityManagerInterface;
use Psr\Log\NullLogger;
use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\Cache\Adapter\ArrayAdapter;
use Symfony\Component\Clock\Clock;
use Symfony\Component\Clock\ClockInterface;
use Symfony\Component\Clock\MockClock;

final class PublishDueOnRequestsTest extends KernelTestCase
{
    private MockClock $clock;
    private ClockInterface $previousClock;

    protected function setUp(): void
    {
        $this->previousClock = Clock::get();
        $this->clock = new MockClock('2030-01-01 12:00:00 UTC');
        Clock::set($this->clock);
        self::bootKernel();
        TestDatabase::reset(self::getContainer()->get(EntityManagerInterface::class));
    }

    protected function tearDown(): void
    {
        parent::tearDown();
        Clock::set($this->previousClock);
    }

    public function testAVisitPublishesDueSchedulesAtMostOnceAMinute(): void
    {
        $cache = new ArrayAdapter();
        $listener = $this->listener($cache, true);
        $first = $this->scheduled('First', 'first-scheduled');
        $this->clock->sleep(60);

        ($listener)();
        self::assertSame('published', $this->pageStatus($first));

        $second = $this->scheduled('Second', 'second-scheduled');
        $this->clock->sleep(60);
        ($listener)();
        self::assertSame('draft', $this->pageStatus($second), 'The check already ran this minute.');
        $cache->delete(PublishDueOnRequests::CHECKED);
        ($listener)();
        self::assertSame('published', $this->pageStatus($second));
    }

    public function testTheOptionTurnsItOff(): void
    {
        $page = $this->scheduled('Waiting', 'waiting-for-cron');
        $this->clock->sleep(60);

        ($this->listener(new ArrayAdapter(), false))();
        self::assertSame('draft', $this->pageStatus($page));
        self::assertFalse(self::getContainer()->getParameter('cms89.publishing.publish_on_requests'), 'Tests keep it off so requests never publish behind their back.');
    }

    private function listener(ArrayAdapter $cache, bool $enabled): PublishDueOnRequests
    {
        return new PublishDueOnRequests(self::getContainer()->get(ManagePublications::class), $cache, new NullLogger(), $enabled);
    }

    private function scheduled(string $title, string $slug): string
    {
        $page = self::getContainer()->get(PageEditor::class)->save(bin2hex(random_bytes(16)), 0, $title, $slug, [
            'version' => 1, 'type' => 'doc', 'content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Goes live on a visit.']]]],
        ]);
        self::getContainer()->get(PublicationWorkflow::class)->schedule('page', $page->id, $page->version, $this->clock->now()->modify('+1 minute'));

        return $page->id;
    }

    private function pageStatus(string $id): string
    {
        return self::getContainer()->get(PageEditor::class)->get($id)->status;
    }
}
