<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Application;

use Cms89\Cms\Comments\Domain\Comment;
use Cms89\Cms\Comments\Domain\CommentRepository;
use Cms89\Cms\Comments\Domain\ReportedCommentIds;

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
