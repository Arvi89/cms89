<?php

declare(strict_types=1);

namespace App\Identity\Contracts;

interface PublicUsernames
{
    /**
     * @param list<string> $ids
     *
     * @return array<string, string> usernames keyed by account ID
     */
    public function forIds(array $ids): array;
}
