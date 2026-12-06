<?php

declare(strict_types=1);

namespace App\Media\Contracts;

use App\Shared\Error\UserFacingError;

final class MediaMissing extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This item is not in the media library.');
    }
}
