<?php

declare(strict_types=1);

namespace App\Blog\Application;

use App\Shared\Error\UserFacingError;

final class TaxonomyConflict extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This category or tag changed in another tab. Reload before saving.');
    }
}
