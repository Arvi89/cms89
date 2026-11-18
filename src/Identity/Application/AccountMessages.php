<?php

declare(strict_types=1);

namespace App\Identity\Application;

interface AccountMessages
{
    public function verification(string $email, string $name, string $token, ?string $returnPath = null): void;

    public function passwordReset(string $email, string $name, string $token): void;
}
