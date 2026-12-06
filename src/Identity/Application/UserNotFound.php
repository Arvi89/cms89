<?php

declare(strict_types=1);

namespace App\Identity\Application;

use App\Shared\Error\UserFacingError;

final class UserNotFound extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This user could not be found.');
    }
}
