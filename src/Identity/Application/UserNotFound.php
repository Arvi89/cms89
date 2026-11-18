<?php

declare(strict_types=1);

namespace App\Identity\Application;

final class UserNotFound extends \DomainException
{
    public function __construct()
    {
        parent::__construct('This user could not be found.');
    }
}
