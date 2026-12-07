<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Contracts\Event;

/** Dispatched after persistence, inside the comment's write transaction. */
final readonly class CommentSubmitted
{
    public function __construct(
        public string $commentId,
        public int $version,
        public \DateTimeImmutable $occurredAt = new \DateTimeImmutable(),
    ) {
    }
}
