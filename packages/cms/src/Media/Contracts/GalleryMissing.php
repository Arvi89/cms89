<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts;

use Cms89\Cms\Shared\Error\UserFacingError;

final class GalleryMissing extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This gallery is no longer available.');
    }
}
