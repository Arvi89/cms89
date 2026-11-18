<?php

declare(strict_types=1);

namespace App\Patterns\Contracts;

final class PatternMissing extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('This pattern no longer exists.');
    }
}
