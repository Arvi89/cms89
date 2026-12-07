<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Contracts;

/** Account identifiers and current delivery addresses for trusted extensions. */
interface ActiveAccounts
{
    public function idByEmail(string $email): ?string;

    public function emailById(string $id): ?string;
}
