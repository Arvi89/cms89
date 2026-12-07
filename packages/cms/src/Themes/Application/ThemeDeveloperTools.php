<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Application;

use Cms89\Cms\Themes\Contracts\Theme;

interface ThemeDeveloperTools
{
    public function validateDirectory(string $directory): Theme;

    public function pack(string $directory, string $destination): Theme;
}
