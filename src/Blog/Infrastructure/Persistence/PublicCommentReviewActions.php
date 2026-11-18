<?php

declare(strict_types=1);

namespace App\Blog\Infrastructure\Persistence;

use App\Blog\Application\Comments\CommentConflict;
use App\Blog\Application\Comments\CommentMissing;
use App\Blog\Application\Comments\ModerateComment;
use App\Blog\Contracts\CommentReviewActions;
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
