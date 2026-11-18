<?php

declare(strict_types=1);

namespace App\Blog\Application\Comments;

final readonly class CommentView
{
    public function __construct(
        public string $id,
        public string $postId,
        public string $postTitle,
        public ?string $postSlug,
        public string $authorId,
        public string $authorName,
        public string $body,
        public string $status,
        public int $version,
        public \DateTimeImmutable $createdAt,
        public \DateTimeImmutable $updatedAt,
    ) {
    }
}
