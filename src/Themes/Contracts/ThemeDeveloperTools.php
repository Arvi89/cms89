<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

interface ThemeDeveloperTools
{
    public function validateDirectory(string $directory): Theme;

    public function pack(string $directory, string $destination): Theme;
}
