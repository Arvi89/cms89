<?php

declare(strict_types=1);

namespace App\Media\Contracts;

use App\Shared\Error\UserFacingError;

final class GalleryMissing extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This gallery is no longer available.');
    }
}
