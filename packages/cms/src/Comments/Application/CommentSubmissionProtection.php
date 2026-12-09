<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Application;

use Cms89\Cms\Comments\Domain\CommentRepository;
use Symfony\Component\Cache\Adapter\AdapterInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Lock\LockFactory;
use Symfony\Component\RateLimiter\RateLimiterFactory;
use Symfony\Component\RateLimiter\Storage\CacheStorage;

final readonly class CommentSubmissionProtection
{
    private CacheStorage $storage;

    public function __construct(
        private ManageCommentSettings $settings,
        private CommentRepository $comments,
        private LockFactory $locks,
        #[Autowire(service: 'cache.rate_limiter')] AdapterInterface $cache,
        #[Autowire('%kernel.secret%')] private string $secret,
    ) {
        $this->storage = new CacheStorage($cache);
    }

    /**
     * The callback saves the comment. It runs only after every core check passed.
     *
     * @param string                  $network the sender's network, from ClientNetwork::of(), so that one IPv6 host
     *                                         cannot get a new network quota from each address in its /64
     * @param callable(): CommentView $submit
     */
    public function submit(
        string $authorId,
        string $postId,
        string $body,
        string $network,
        callable $submit,
    ): CommentView {
        // Serialize the duplicate/cooldown query and save across requests. A
        // concurrent request fails immediately instead of waiting.
        $lock = $this->locks->createLock('blog.comment.submit.'.$authorId, 120);
        if (!$lock->acquire()) {
            throw new CommentSubmissionRejected('busy', 1);
        }
        try {
            $settings = $this->settings->get();
            $rejection = null;
            // The limiter state keeps its key, so the network is stored only as a keyed hash.
            $networkKey = hash_hmac('sha256', $network, $this->secret);
            $quotas = [
                ['account.minute', $authorId, $settings->minuteLimit, '1 minute', 'account'],
                ['account.hour', $authorId, $settings->hourlyLimit, '1 hour', 'account'],
                ['network.minute', $networkKey, $settings->ipMinuteLimit, '1 minute', 'network'],
                ['network.hour', $networkKey, $settings->ipHourlyLimit, '1 hour', 'network'],
            ];
            foreach ($quotas as [$name, $key, $limit, $interval, $reason]) {
                // A changed quota starts a new policy window; approval-only
                // setting changes do not reset any comment rate budget.
                $factory = new RateLimiterFactory([
                    'id' => 'blog.comment.'.$name.'.'.$limit,
                    'policy' => 'sliding_window', 'limit' => $limit, 'interval' => $interval,
                ], $this->storage, $this->locks);
                $decision = $factory->create($key)->consume();
                if (!$decision->isAccepted()) {
                    $candidate = new CommentSubmissionRejected($reason, $decision->getRetryAfter()->getTimestamp() - time());
                    if (null === $rejection || $candidate->retrySeconds > $rejection->retrySeconds) {
                        $rejection = $candidate;
                    }
                }
            }
            // Cooldown follows a saved comment, not a refused one.
            if ($settings->cooldownSeconds > 0 && null !== ($last = $this->comments->lastSubmittedAt($authorId))) {
                $wait = $last->getTimestamp() + $settings->cooldownSeconds - time();
                if ($wait > 0 && (null === $rejection || $wait > $rejection->retrySeconds)) {
                    $rejection = new CommentSubmissionRejected('cooldown', $wait);
                }
            }
            if ($settings->duplicateWindowSeconds > 0) {
                $duplicate = $this->comments->duplicateSubmittedAt(
                    $authorId, $postId, $body, new \DateTimeImmutable('-'.$settings->duplicateWindowSeconds.' seconds'),
                );
                if (null !== $duplicate) {
                    $wait = $duplicate->getTimestamp() + $settings->duplicateWindowSeconds - time();
                    if ($wait > 0 && (null === $rejection || $wait > $rejection->retrySeconds)) {
                        $rejection = new CommentSubmissionRejected('duplicate', $wait);
                    }
                }
            }
            if (null !== $rejection) {
                throw $rejection;
            }

            return $submit();
        } finally {
            $lock->release();
        }
    }
}
