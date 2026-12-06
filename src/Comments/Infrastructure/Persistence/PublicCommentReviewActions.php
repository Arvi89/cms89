<?php

declare(strict_types=1);

namespace App\Comments\Infrastructure\Persistence;

use App\Comments\Application\CommentConflict;
use App\Comments\Application\CommentMissing;
use App\Comments\Application\ModerateComment;
use App\Comments\Contracts\CommentReviewActions;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(CommentReviewActions::class)]
final readonly class PublicCommentReviewActions implements CommentReviewActions
{
    public function __construct(private ModerateComment $moderate)
    {
    }

    public function moderate(string $id, int $expectedVersion, string $action): bool
    {
        try {
            ($this->moderate)($id, $expectedVersion, $action);

            return true;
        } catch (CommentConflict|CommentMissing) {
            return false;
        }
    }
}
