<?php

declare(strict_types=1);

namespace App\Content\Domain;

use App\Shared\Error\UserFacingError;

final class DuplicateSlug extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('A page already uses this slug.');
    }
}
