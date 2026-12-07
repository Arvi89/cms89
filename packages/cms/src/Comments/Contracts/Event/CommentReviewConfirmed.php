<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Contracts\Event;

/** An administrator confirmed a published comment, inside the write transaction. */
final readonly class CommentReviewConfirmed
{
    public function __construct(
        public string $commentId,
        public int $version,
        public \DateTimeImmutable $occurredAt = new \DateTimeImmutable(),
    ) {
    }
}
