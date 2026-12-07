<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Domain;

interface UrlHistoryRepository
{
    public function find(string $path): ?UrlHistory;
}
