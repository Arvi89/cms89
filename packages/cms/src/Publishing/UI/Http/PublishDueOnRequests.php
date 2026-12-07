<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\UI\Http;

use Cms89\Cms\Publishing\Application\ManagePublications;
use Psr\Log\LoggerInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpKernel\KernelEvents;
use Symfony\Contracts\Cache\CacheInterface;
use Symfony\Contracts\Cache\ItemInterface;

/**
 * Publishes due schedules after a response is sent, at most once a minute, so scheduling works
 * without cron. Under PHP-FPM this runs after the visitor already has the page. Cron running
 * `cms89:publish-due` stays the exact option for sites with little traffic.
 *
 * Two requests can still both run it, for example on two hosts with separate caches; that is
 * safe because ManagePublications locks each item and checks again that it is due.
 */
#[AsEventListener(event: KernelEvents::TERMINATE)]
final readonly class PublishDueOnRequests
{
    public const string CHECKED = 'cms89.publishing.due_checked';
    private const int INTERVAL = 60;

    public function __construct(
        private ManagePublications $publications,
        #[Autowire(service: 'cache.app')] private CacheInterface $cache,
        private LoggerInterface $logger,
        #[Autowire('%cms89.publishing.publish_on_requests%')] private bool $enabled,
    ) {
    }

    public function __invoke(): void
    {
        if (!$this->enabled) {
            return;
        }
        $due = false;
        try {
            // The marker is computed, and the check runs, only when the previous marker expired.
            $this->cache->get(self::CHECKED, static function (ItemInterface $item) use (&$due): bool {
                $item->expiresAfter(self::INTERVAL);
                $due = true;

                return true;
            });
            if ($due) {
                $this->publications->publishDue();
            }
        } catch (\Throwable $error) {
            // The visitor already has their response; a failure here must not turn into an error page.
            $this->logger->error('Publishing due schedules after a request failed.', ['exception' => $error]);
        }
    }
}
