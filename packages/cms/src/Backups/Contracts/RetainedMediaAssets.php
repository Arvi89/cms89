<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\Contracts;

/** Originals attached to records whose module data is outside a content archive. */
interface RetainedMediaAssets
{
    /** @return iterable<string> */
    public function assetIds(): iterable;
}
