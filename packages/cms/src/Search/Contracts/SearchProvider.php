<?php

declare(strict_types=1);

namespace Cms89\Cms\Search\Contracts;

/** Modules supply public read models, never entities or draft content. */
interface SearchProvider
{
    public function type(): string;

    public function label(): string;

    /**
     * Return the first bounded public matches, ordered by score/date/id descending.
     * Use score 1 for a title match and 0 for a body/excerpt-only match.
     * Dates use the same UTC Y-m-d H:i:s representation as publication snapshots.
     */
    public function search(string $query, int $limit): SearchBatch;
}
