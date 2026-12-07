<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Domain;

use Cms89\Cms\Shared\Error\UserFacingError;

final class Comment
{
    private string $id;
    private CommentStatus $status = CommentStatus::Pending;
    private int $version = 1;
    private \DateTimeImmutable $createdAt;
    private \DateTimeImmutable $updatedAt;

    public function __construct(
        private string $postId,
        private string $authorId,
        private string $authorName,
        private string $body,
    ) {
        foreach ([$postId, $authorId] as $id) {
            if (!preg_match('/^[a-f0-9]{32}$/D', $id)) {
                throw new UserFacingError('Invalid comment identity.');
            }
        }
        $this->authorName = trim($authorName);
        $this->body = trim($body);
        if ('' === $this->authorName || mb_strlen($this->authorName) > 80) {
            throw new UserFacingError('Use a public name between 1 and 80 characters.');
        }
        if ('' === $this->body || mb_strlen($this->body) > 5000) {
            throw new UserFacingError('Use a comment between 1 and 5,000 characters.');
        }
        $this->id = bin2hex(random_bytes(16));
        $this->createdAt = $this->updatedAt = new \DateTimeImmutable();
    }

    public function moderate(string $action): void
    {
        $status = match ($action) {
            'approve' => CommentStatus::Approved,
            'unapprove', 'restore' => CommentStatus::Pending,
            'spam' => CommentStatus::Spam,
            'trash' => CommentStatus::Trash,
            default => throw new UserFacingError('Choose a valid moderation action.'),
        };
        if ($status !== $this->status) {
            $this->status = $status;
            $this->updatedAt = new \DateTimeImmutable();
        }
    }

    public function confirmReview(): void
    {
        if (CommentStatus::Approved !== $this->status) {
            throw new UserFacingError('Only a published comment can be kept published.');
        }
        // Persist the decision so optimistic locking also protects a confirmation.
        $this->updatedAt = new \DateTimeImmutable();
    }

    public function getId(): string
    {
        return $this->id;
    }

    public function getPostId(): string
    {
        return $this->postId;
    }

    public function getAuthorId(): string
    {
        return $this->authorId;
    }

    public function getAuthorName(): string
    {
        return $this->authorName;
    }

    public function getBody(): string
    {
        return $this->body;
    }

    public function getStatus(): CommentStatus
    {
        return $this->status;
    }

    public function getVersion(): int
    {
        return $this->version;
    }

    public function getCreatedAt(): \DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function getUpdatedAt(): \DateTimeImmutable
    {
        return $this->updatedAt;
    }
}
