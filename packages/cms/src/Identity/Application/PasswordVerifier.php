<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Application;

interface PasswordVerifier
{
    public function verify(string $hash, #[\SensitiveParameter] string $password): bool;
}
