<?php

declare(strict_types=1);

namespace App\Tests\Publishing;

use App\Tests\Support\TestDatabase;
use Cms89\Cms\Identity\Domain\User;
use Cms89\Cms\Identity\Domain\UserRepository;
use Cms89\Cms\Identity\Infrastructure\Security\SecurityUser;
use Cms89\Cms\Publishing\Domain\PublicationRepository;
use Cms89\Cms\Publishing\Domain\ScheduledPublication;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\Clock\Clock;
use Symfony\Component\Clock\MockClock;

final class OverduePublicationsTest extends WebTestCase
{
    public function testTheOverviewWarnsWhenSchedulesWaitPastTheGracePeriod(): void
    {
        $previousClock = Clock::get();
        $clock = new MockClock('2030-01-01 12:00:00 UTC');
        Clock::set($clock);

        try {
            $browser = self::createClient();
            $container = self::getContainer();
            TestDatabase::reset($container->get(EntityManagerInterface::class));
            $user = new User('admin@example.test', 'unused-hash', 'admin');
            $container->get(UserRepository::class)->save($user);
            $browser->loginUser(new SecurityUser($user));
            $records = $container->get(PublicationRepository::class);
            $card = 'a.attention-card[data-attention-id="publishing.overdue"]';

            $records->saveSchedule($this->schedule('page', $clock->now()->modify('-2 minutes')));
            $failed = $this->schedule('post', $clock->now()->modify('-1 hour'));
            $failed->fail('The address is in use.');
            $records->saveSchedule($failed);
            $browser->request('GET', '/admin');
            self::assertResponseIsSuccessful();
            self::assertSelectorNotExists($card, 'Recently due and failed schedules are not a cron problem.');

            $records->saveSchedule($this->schedule('post', $clock->now()->modify('-1 hour')));
            $browser->request('GET', '/admin');
            self::assertSelectorTextContains($card, 'Overdue scheduled publications');
            self::assertSelectorTextContains($card.' .attention-card-count', '1');
            self::assertSelectorTextContains($card, 'cms89:publish-due');
            self::assertSame('/admin/publishing', $browser->getCrawler()->filter($card)->attr('href'));
        } finally {
            Clock::set($previousClock);
        }
    }

    private function schedule(string $type, \DateTimeImmutable $at): ScheduledPublication
    {
        return new ScheduledPublication($type, bin2hex(random_bytes(16)), 'Scheduled '.$type, 1, ['document' => []], $at);
    }
}
