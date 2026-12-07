<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Application;

use Cms89\Cms\Shared\Error\UserFacingError;

final class UserConflict extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This account changed in another tab. Reload it before saving again.');
    }
}
