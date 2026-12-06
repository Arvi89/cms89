<?php

declare(strict_types=1);

namespace App\Blog\Domain;

use App\Shared\Error\UserFacingError;

final class DuplicateSlug extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('Another post already uses this URL, including a published version. Choose a different URL.');
    }
}
