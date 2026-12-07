<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Contracts;

/** Human moderation from trusted installed tools; HTTP callers still require authorization. */
interface CommentReviewActions
{
    /** Return false when the comment disappeared or a newer moderation decision exists. */
    public function moderate(string $id, int $expectedVersion, string $action): bool;
}
