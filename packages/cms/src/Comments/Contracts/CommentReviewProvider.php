<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Contracts;

/** Tag implementations with app.comment_review_provider. Saved assessments remain readable while disabled. */
interface CommentReviewProvider
{
    /**
     * @param list<string> $commentIds
     *
     * @return array<string, CommentReviewSummary>
     */
    public function summaries(array $commentIds): array;
}
