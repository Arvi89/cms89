<?php

declare(strict_types=1);

namespace App\Content\Domain;

final class DuplicateSlug extends \DomainException
{
    public function __construct()
    {
        parent::__construct('A page already uses this slug.');
    }
}
