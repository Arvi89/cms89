<?php

declare(strict_types=1);

namespace App\Site\Domain;

interface UrlHistoryRepository
{
    public function find(string $path): ?UrlHistory;
}
