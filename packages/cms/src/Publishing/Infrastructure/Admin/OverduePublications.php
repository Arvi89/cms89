<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\Infrastructure\Admin;

use Cms89\Cms\Admin\Contracts\AttentionItem;
use Cms89\Cms\Admin\Contracts\AttentionProvider;
use Cms89\Cms\Publishing\Domain\PublicationRepository;
use Symfony\Component\Clock\ClockInterface;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

/** Schedules still waiting well past their time mean nothing runs the publisher: no visits, no cron, or it fails. At most 100 are counted. */
#[AutoconfigureTag('cms89.admin_attention')]
final readonly class OverduePublications implements AttentionProvider
{
    /** The publisher runs at most once a minute; five minutes allows for a slow run without false alarms. */
    public const GRACE_MINUTES = 5;

    public function __construct(
        private PublicationRepository $records,
        private ClockInterface $clock,
    ) {
    }

    public function items(): array
    {
        $count = count($this->records->due($this->clock->now()->modify('-'.self::GRACE_MINUTES.' minutes')));

        return 0 === $count ? [] : [new AttentionItem(
            'publishing.overdue', 'Overdue scheduled publications', $count, 'admin_publishing', [],
            'Scheduled items are past their time and still waiting. Run php bin/console cms89:publish-due to publish them, and check the application log if they stay here.',
        )];
    }
}
