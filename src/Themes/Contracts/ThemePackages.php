<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

interface ThemePackages
{
    public function install(string $zipPath): Theme;

    /** Runs the settings commit after hiding the package, and restores the package if it throws. */
    public function remove(Theme $theme, ?\Closure $commit = null): void;
}
