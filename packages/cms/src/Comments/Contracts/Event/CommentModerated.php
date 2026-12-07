<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Contracts\Event;

/** Dispatched for an actual status transition, inside the write transaction. */
final readonly class CommentModerated
{
    public function __construct(
        public string $commentId,
        public int $version,
        public string $previousStatus,
        public string $status,
        public \DateTimeImmutable $occurredAt = new \DateTimeImmutable(),
        public bool $automatic = false,
    ) {
    }
}
