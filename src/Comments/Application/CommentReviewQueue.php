<?php

declare(strict_types=1);

namespace App\Comments\Application;

use App\Comments\Domain\Comment;
use App\Comments\Domain\CommentRepository;
use App\Comments\Domain\ReportedCommentIds;

/** Pending approval and extension concerns are different reasons to review the same comment. */
final readonly class CommentReviewQueue
{
    public function __construct(private CommentRepository $comments, private ReportedCommentIds $reports)
    {
    }

    /** @return list<Comment> */
    public function page(int $offset, int $limit): array
    {
        return $this->comments->review($this->reports->ids(), $offset, $limit);
    }

    public function count(): int
    {
        return $this->comments->reviewCount($this->reports->ids());
    }
}
