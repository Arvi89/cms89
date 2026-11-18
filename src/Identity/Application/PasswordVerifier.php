<?php

declare(strict_types=1);

namespace App\Identity\Application;

interface PasswordVerifier
{
    public function verify(string $hash, #[\SensitiveParameter] string $password): bool;
}
