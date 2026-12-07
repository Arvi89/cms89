<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Application;

use Cms89\Cms\Shared\Error\UserFacingError;

final class TaxonomyConflict extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This category or tag changed in another tab. Reload before saving.');
    }
}
