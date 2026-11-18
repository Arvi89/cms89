<?php

declare(strict_types=1);

namespace App\Search\Contracts;

interface SiteSearch
{
    /** @return array<string, string> Type => readable filter label. */
    public function types(): array;

    public function search(string $query, string $type = 'all', int $page = 1): SearchPage;
}
