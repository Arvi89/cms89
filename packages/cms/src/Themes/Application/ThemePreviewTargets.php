<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Application;

use Cms89\Cms\Themes\Contracts\ThemePreviewTarget;

interface ThemePreviewTargets
{
    /** @return list<ThemePreviewTarget> */
    public function all(): array;
}
