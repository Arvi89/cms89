<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Contracts;

final readonly class CommentReviewSummary
{
    public function __construct(
        public string $label,
        public string $state,
        public string $reason,
        public ?string $url = null,
    ) {
        if ('' === trim($label) || mb_strlen($label) > 100 || mb_strlen($reason) > 2000
            || !in_array($state, ['queued', 'checking', 'clear', 'flagged', 'failed', 'skipped', 'dismissed'], true)
            || (null !== $url && (!str_starts_with($url, '/') || str_starts_with($url, '//') || str_contains($url, '\\') || preg_match('/[\x00-\x20\x7f]/', $url)))) {
            throw new \InvalidArgumentException('Invalid comment review summary.');
        }
    }
}
