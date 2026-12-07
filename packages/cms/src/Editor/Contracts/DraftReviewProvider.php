<?php

declare(strict_types=1);

namespace Cms89\Cms\Editor\Contracts;

interface DraftReviewProvider
{
    /** Returns the review endpoint for a page or post, or null while the feature is unavailable. */
    public function reviewUrl(string $type, string $id): ?string;
}
