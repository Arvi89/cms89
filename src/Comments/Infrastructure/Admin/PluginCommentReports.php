<?php

declare(strict_types=1);

namespace App\Comments\Infrastructure\Admin;

use App\Comments\Contracts\CommentReviewQueueProvider;
use App\Comments\Domain\ReportedCommentIds;
use Psr\Log\LoggerInterface;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

#[AsAlias(ReportedCommentIds::class)]
final readonly class PluginCommentReports implements ReportedCommentIds
{
    /** @param iterable<CommentReviewQueueProvider> $providers */
    public function __construct(
        #[AutowireIterator('comments.review_queue_provider')] private iterable $providers,
        private LoggerInterface $logger,
    ) {
    }

    public function ids(): array
    {
        $ids = [];
        foreach ($this->providers as $provider) {
            try {
                $reported = [];
                foreach ($provider->commentIds() as $id) {
                    if (!preg_match('/^[a-f0-9]{32}$/D', $id)) {
                        throw new \LogicException('Invalid comment review identity.');
                    }
                    $reported[$id] = true;
                }
                $ids += $reported;
            } catch (\Throwable) {
                // A broken extension must not hide pending comments or leak diagnostics.
                $this->logger->warning('A comment review queue could not be loaded.', ['provider' => $provider::class]);
            }
        }

        return array_keys($ids);
    }
}
