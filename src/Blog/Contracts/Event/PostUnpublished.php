<?php

declare(strict_types=1);

namespace App\Blog\Contracts\Event;

final readonly class PostUnpublished
{
    public function __construct(
        public string $postId,
        public int $version,
        public ?string $previousSlug,
        public \DateTimeImmutable $occurredAt = new \DateTimeImmutable(),
    ) {
    }
}
