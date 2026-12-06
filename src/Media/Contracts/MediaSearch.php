<?php

declare(strict_types=1);

namespace App\Media\Contracts;

interface MediaSearch
{
    /** @return list<array{id: string, name: string, kind: string}> Active media matching the library's search, newest first. */
    public function matchingFiles(string $query, int $limit): array;
}
