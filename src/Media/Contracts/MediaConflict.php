<?php

declare(strict_types=1);

namespace App\Media\Contracts;

use App\Shared\Error\UserFacingError;

final class MediaConflict extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This media changed since you opened it. Your edits are still here. Reload the saved details before trying again.');
    }
}
