<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts;

use Cms89\Cms\Shared\Error\UserFacingError;

final class GalleryConflict extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This gallery changed since you opened it. Your edits are still here. Reopen the saved gallery before trying again.');
    }
}
