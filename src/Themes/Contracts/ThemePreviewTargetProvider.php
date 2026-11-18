<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

interface ThemePreviewTargetProvider
{
    /** @return list<ThemePreviewTarget> */
    public function targets(): array;
}
