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
        $message = match ($reason) {
            'duplicate' => 'This comment has already been received.',
            'network' => 'Too many comments have been submitted from this network.',
            'busy' => 'Another comment from your account is still being submitted.',
            default => 'You are commenting too quickly.',
        };
        $hours = intdiv($this->retrySeconds, 3600);
        $minutes = intdiv($this->retrySeconds % 3600, 60);
        $seconds = $this->retrySeconds % 60;
        $parts = [];
        foreach (['hour' => $hours, 'minute' => $minutes, 'second' => $seconds] as $unit => $amount) {
            if ($amount > 0) {
                $parts[] = $amount.' '.$unit.($amount > 1 ? 's' : '');
            }
        }
        $wait = implode(' ', $parts);
        parent::__construct('duplicate' === $reason
            ? $message.' You do not need to send it again. Repeating it is blocked for '.$wait.'.'
            : $message.' Please try again in '.$wait.'.');
    }
}
