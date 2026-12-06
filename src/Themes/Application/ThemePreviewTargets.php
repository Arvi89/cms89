<?php

declare(strict_types=1);

namespace App\Themes\Application;

use App\Themes\Contracts\ThemePreviewTarget;

interface ThemePreviewTargets
{
    /** @return list<ThemePreviewTarget> */
    public function all(): array;
}
