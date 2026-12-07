<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Application;

interface ThemeRendering
{
    /** Data contains public scalar arrays; fragments contain core-rendered HTML. */
    public function render(string $slot, array $data, array $fragments, string $fallback): string;

    /** @return list<string> */
    public function styles(): array;

    public function tokens(): string;

    public function info(): array;

    public function asset(string $path): string;
}
