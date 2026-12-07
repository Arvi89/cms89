<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Domain;

interface CommentRepository
{
    public function find(string $id): ?Comment;

    /** @return list<Comment> */
    public function approved(string $postId, int $offset, int $limit): array;

    public function approvedCount(string $postId): int;

    /** @return list<Comment> */
    public function pendingForAuthor(string $postId, string $authorId, int $limit): array;

    public function pendingForAuthorCount(string $postId, string $authorId): int;

    /** @return list<Comment> */
    public function moderation(?CommentStatus $status, int $offset, int $limit): array;

    public function moderationCount(?CommentStatus $status): int;

    /** Pending comments plus published comments reported by extensions, counted once.
     *
     * @param list<string> $reportedIds
     *
     * @return list<Comment>
     */
    public function review(array $reportedIds, int $offset, int $limit): array;

    /** @param list<string> $reportedIds */
    public function reviewCount(array $reportedIds): int;

    /** @return list<Comment> */
    public function byAuthor(string $authorId, int $offset, int $limit): array;

    public function byAuthorCount(string $authorId): int;

    /** @return array<string, int> */
    public function counts(): array;

    public function lastSubmittedAt(string $authorId): ?\DateTimeImmutable;

    public function duplicateSubmittedAt(
        string $authorId,
        string $postId,
        string $body,
        \DateTimeImmutable $since,
    ): ?\DateTimeImmutable;

    public function save(Comment $comment): void;

    public function confirmReview(Comment $comment): void;
}
