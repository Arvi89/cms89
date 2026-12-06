<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

final readonly class ThemeView
{
    public function __construct(
        public Theme $theme,
        public array $settings,
        public bool $preview = false,
        public ?string $error = null,
        public array $areas = [],
        public array $variations = [],
        public array $sidebarAssignments = [],
    ) {
    }
}
