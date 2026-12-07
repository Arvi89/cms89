<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Application;

use Cms89\Cms\Themes\Contracts\Theme;

interface ThemeTemplateValidator
{
    /** Compile/check all templates before making a package available. */
    public function validate(Theme $theme): void;
}
