<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

interface ThemePreviewTargets
{
    /** @return list<ThemePreviewTarget> */
    public function all(): array;
}
