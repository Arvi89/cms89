<?php

declare(strict_types=1);

namespace App\Identity\Application;

final class UserConflict extends \DomainException
{
    public function __construct()
    {
        parent::__construct('This account changed in another tab. Reload it before saving again.');
    }
}
