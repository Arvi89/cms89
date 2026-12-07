<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Contracts;

/** Modules remember URL ownership inside their publication transaction. */
interface PublishedUrlHistory
{
    public function remember(string $path, string $targetType, string $targetId): void;
}
