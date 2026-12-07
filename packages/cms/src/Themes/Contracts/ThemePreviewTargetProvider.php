<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Contracts;

interface ThemePreviewTargetProvider
{
    /** @return list<ThemePreviewTarget> */
    public function targets(): array;
}
