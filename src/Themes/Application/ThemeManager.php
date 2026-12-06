<?php

declare(strict_types=1);

namespace App\Themes\Application;

use App\Themes\Contracts\Theme;
use App\Themes\Contracts\ThemeState;

interface ThemeManager
{
    public function state(): ThemeState;

    public function install(string $zipPath): Theme;

    public function saveSettings(string $id, array $settings, int $version): ThemeState;

    public function saveAreas(string $id, array $areas, int $version): ThemeState;

    public function saveVariation(
        string $id,
        string $variationId,
        string $name,
        array $blocks,
        int $version,
        ?string $area = null,
    ): ThemeState;

    public function removeVariation(string $id, string $variationId, int $version): ThemeState;

    public function saveSidebarAssignments(string $id, array $assignments, int $version): ThemeState;

    public function publishSidebars(string $id, int $version, ?array $assignments = null): ThemeState;

    public function activate(string $id, int $version): ThemeState;

    public function remove(string $id, int $version): ThemeState;
}
