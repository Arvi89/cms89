<?php

declare(strict_types=1);

namespace App\Themes\Application;

use App\Themes\Contracts\Theme;

interface ThemeTemplateValidator
{
    /** Compile/check all templates before making a package available. */
    public function validate(Theme $theme): void;
}
