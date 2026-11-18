<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

interface ThemePackages
{
    public function install(string $zipPath): Theme;

    public function remove(Theme $theme): void;
}
