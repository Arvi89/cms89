<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\Contracts;

/** Optional support for reading the latest saved editorial text, including unpublishable drafts. */
interface ReviewDraftSource
{
    public function reviewDraft(string $id): ?ReviewDraft;
}
