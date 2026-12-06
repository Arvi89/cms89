<?php

declare(strict_types=1);

namespace App\Comments\Contracts;

interface CommentReviewAvailability
{
    /** Keep existing comments that are neither spam nor trashed, without loading text.
     *
     * @param list<string> $commentIds
     *
     * @return list<string>
     */
    public function reviewableIds(array $commentIds): array;
}
