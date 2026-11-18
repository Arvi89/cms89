<?php

declare(strict_types=1);

namespace App\Site\Contracts;

/** Modules remember URL ownership inside their publication transaction. */
interface PublishedUrlHistory
{
    public function remember(string $path, string $targetType, string $targetId): void;
}
