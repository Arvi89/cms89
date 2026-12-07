<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Infrastructure\Persistence;

use Cms89\Cms\Comments\Application\CommentConflict;
use Cms89\Cms\Comments\Application\CommentMissing;
use Cms89\Cms\Comments\Application\ModerateComment;
use Cms89\Cms\Comments\Contracts\CommentReviewActions;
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
