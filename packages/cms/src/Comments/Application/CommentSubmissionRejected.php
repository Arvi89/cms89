<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Application;

use Symfony\Component\DependencyInjection\Attribute\Exclude;

#[Exclude]
final class CommentSubmissionRejected extends \RuntimeException
{
    public readonly int $retrySeconds;

    public function __construct(public readonly string $reason, int $retrySeconds)
    {
        $this->retrySeconds = max(1, $retrySeconds);
        $wait = array_map(static fn (array $part): string => str_replace('%count%', (string) $part[1], explode('|', $part[0])[1 === $part[1] ? 0 : 1]), $this->wait());
        parent::__construct(str_replace('%wait%', implode(' ', $wait), $this->sentence()));
    }

    /** What the visitor reads, in English, where %wait% stands for how long to wait. */
    public function sentence(): string
    {
        return match ($this->reason) {
            'duplicate' => 'This comment has already been received. You do not need to send it again. Repeating it is blocked for %wait%.',
            'network' => 'Too many comments have been submitted from this network. Please try again in %wait%.',
            'busy' => 'Another comment from your account is still being submitted. Please try again in %wait%.',
            default => 'You are commenting too quickly. Please try again in %wait%.',
        };
    }

    /**
     * How long to wait, from hours down to seconds, as English unit texts with their amounts.
     *
     * @return list<array{string, int}> such as [['%count% minute|%count% minutes', 1], ['%count% second|%count% seconds', 30]]
     */
    public function wait(): array
    {
        $parts = [];
        foreach (['%count% hour|%count% hours' => intdiv($this->retrySeconds, 3600), '%count% minute|%count% minutes' => intdiv($this->retrySeconds % 3600, 60), '%count% second|%count% seconds' => $this->retrySeconds % 60] as $unit => $amount) {
            if ($amount > 0) {
                $parts[] = [$unit, $amount];
            }
        }

        return $parts;
    }
}
