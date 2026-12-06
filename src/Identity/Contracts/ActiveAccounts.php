<?php

declare(strict_types=1);

namespace App\Identity\Contracts;

/** Account identifiers and current delivery addresses for trusted extensions. */
interface ActiveAccounts
{
    public function idByEmail(string $email): ?string;

    public function emailById(string $id): ?string;
}
