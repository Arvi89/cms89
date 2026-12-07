<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts;

use Cms89\Cms\Shared\Error\UserFacingError;

final class MediaConflict extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This media changed since you opened it. Your edits are still here. Reload the saved details before trying again.');
    }
}
