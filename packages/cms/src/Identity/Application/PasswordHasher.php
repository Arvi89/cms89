<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Application;

interface PasswordHasher
{
    public function hash(#[\SensitiveParameter] string $password): string;
}
