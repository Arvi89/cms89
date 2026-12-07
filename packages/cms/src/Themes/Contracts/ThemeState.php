<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Contracts;

final readonly class ThemeState
{
    public function __construct(
        public string $activeId,
        public int $version,
        public array $settingsById,
        public array $activeSettings,
        public array $areasById = [],
        public array $activeAreas = [],
        public array $variationsById = [],
        public array $activeVariations = [],
        public array $sidebarAssignmentsById = [],
        public array $activeSidebarAssignments = [],
        /** @var list<string> included themes removed from Appearance */
        public array $hiddenIds = [],
    ) {
    }
}
