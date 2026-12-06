<?php

declare(strict_types=1);

namespace App\Themes\Application;

use App\Themes\Contracts\Theme;

interface ThemeDeveloperTools
{
    public function validateDirectory(string $directory): Theme;

    public function pack(string $directory, string $destination): Theme;
}
