<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

interface ThemeTemplateValidator
{
    /** Compile/check all templates before making a package available. */
    public function validate(Theme $theme): void;
}
