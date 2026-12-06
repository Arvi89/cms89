<?php

declare(strict_types=1);

namespace App\Identity\Application;

use App\Shared\Error\UserFacingError;

final class PasswordRules
{
    public static function validate(#[\SensitiveParameter] string $password): void
    {
        if (mb_strlen($password) < 12 || strlen($password) > 72) {
            throw new UserFacingError('Use at least 12 characters and at most 72 bytes for the password.');
        }
    }
}
