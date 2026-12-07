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
     * The callback runs only after every core check, so plugins do not spend
     * remote verification or AI calls on comments already rejected here.
     *
     * @param callable(): ?CommentView $submit
     */
    public function submit(
        string $authorId,
        string $postId,
        string $body,
        ?string $clientIp,
        callable $submit,
    ): ?CommentView {
        // Serialize the duplicate/cooldown query and save across requests. A
        // concurrent request fails immediately instead of waiting on CAPTCHA/AI.
        $lock = $this->locks->createLock('blog.comment.submit.'.$authorId, 120);
        if (!$lock->acquire()) {
            throw new CommentSubmissionRejected('busy', 1);
        }
        try {
            $settings = $this->settings->get();
            $rejection = null;
            $quotas = [
                ['account.minute', $authorId, $settings->minuteLimit, '1 minute', 'account'],
                ['account.hour', $authorId, $settings->hourlyLimit, '1 hour', 'account'],
            ];
            if (null !== $clientIp && '' !== $clientIp) {
                $network = hash_hmac('sha256', $clientIp, $this->secret);
                $quotas[] = ['network.minute', $network, $settings->ipMinuteLimit, '1 minute', 'network'];
                $quotas[] = ['network.hour', $network, $settings->ipHourlyLimit, '1 hour', 'network'];
            }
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
            // Cooldown follows a saved comment, not an unsuccessful CAPTCHA.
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
