<?php

declare(strict_types=1);

namespace App\Blog\Application;

final class TaxonomyConflict extends \DomainException
{
    public function __construct()
    {
        parent::__construct('This category or tag changed in another tab. Reload before saving.');
    }
}
