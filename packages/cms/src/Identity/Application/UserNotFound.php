<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Application;

use Cms89\Cms\Shared\Error\UserFacingError;

final class UserNotFound extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This user could not be found.');
    }
}
