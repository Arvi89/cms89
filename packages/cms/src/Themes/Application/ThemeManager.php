<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Application;

use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\Contracts\ThemeState;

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

    /**
     * Removes a theme from Appearance. An uploaded theme is deleted; an uploaded update of an
     * included theme goes back to the included copy; an included theme is hidden, since every
     * CMS89 update brings it back, and keeps its saved design.
     */
    public function remove(string $id, int $version): ThemeState;

    /** Puts a removed included theme back in Appearance. */
    public function restore(string $id, int $version): ThemeState;
}
