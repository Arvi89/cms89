<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

interface ThemeAreaRendering
{
    /** @param array<string, mixed> $context Public scalar data only. */
    public function render(string $area, array $context = []): string;
}
