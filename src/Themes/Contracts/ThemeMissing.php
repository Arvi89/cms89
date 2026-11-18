<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

final class ThemeMissing extends \RuntimeException
{
    public function __construct(string $message = 'This theme is no longer installed.')
    {
        parent::__construct($message);
    }
}
