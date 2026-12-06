<?php

declare(strict_types=1);

namespace App\Identity\Application;

use App\Shared\Error\UserFacingError;

final class UserConflict extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This account changed in another tab. Reload it before saving again.');
    }
}
