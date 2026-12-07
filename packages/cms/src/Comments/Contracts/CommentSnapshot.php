<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Contracts;

/** A private moderation read model. Public author/post context contains no private account fields. */
final readonly class CommentSnapshot
{
    public function __construct(
        public string $id,
        public string $postId,
        public string $body,
        public string $status,
        public int $version,
        public ?string $authorName = null,
        public ?string $postTitle = null,
        public ?string $postSlug = null,
        public ?\DateTimeImmutable $createdAt = null,
    ) {
    }
}
