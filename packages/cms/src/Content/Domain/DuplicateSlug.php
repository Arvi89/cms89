<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Domain;

use Cms89\Cms\Shared\Error\UserFacingError;

final class DuplicateSlug extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('A page already uses this slug.');
    }
}
