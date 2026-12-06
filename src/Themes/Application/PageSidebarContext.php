<?php

declare(strict_types=1);

namespace App\Themes\Application;

interface PageSidebarContext
{
    public function select(array $choice, string $kind = 'page', bool $isHome = false): array;

    public function get(): array;

    /** Current root document's selections keyed by theme-defined region. */
    public function all(): array;
}
