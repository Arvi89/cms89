<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Domain;

final class ThemeSettings
{
    private string $id = 'appearance';
    private int $version = 1;
    private string $activeId = 'evergreen';
    private array $settingsById = [];
    private array $activeSettings = [];
    private array $areasById = [];
    private array $activeAreas = [];
    private array $variationsById = [];
    private array $activeVariations = [];
    private array $sidebarAssignmentsById = [];
    private array $activeSidebarAssignments = [];

    public function saveDesign(string $id, array $settings): void
    {
        $this->settingsById[$id] = $settings;
    }

    public function saveAreas(string $id, array $areas): void
    {
        $this->areasById[$id] = $areas;
    }

    public function activate(
        string $id,
        array $settings,
        array $areas = [],
        array $variations = [],
        array $sidebarAssignments = [],
    ): void {
        $this->activeId = $id;
        $this->activeSettings = $settings;
        $this->activeAreas = $areas;
        $this->activeVariations = $variations;
        $this->activeSidebarAssignments = $sidebarAssignments;
    }

    public function forget(string $id): void
    {
        unset($this->settingsById[$id], $this->areasById[$id], $this->variationsById[$id], $this->sidebarAssignmentsById[$id]);
    }

    public function saveVariations(string $id, array $variations): void
    {
        $this->variationsById[$id] = $variations;
    }

    public function saveSidebarAssignments(string $id, array $assignments): void
    {
        $this->sidebarAssignmentsById[$id] = $assignments;
    }

    public function publishSidebars(array $areas, array $variations, array $assignments): void
    {
        $this->activeAreas = $areas;
        $this->activeVariations = $variations;
        $this->activeSidebarAssignments = $assignments;
    }

    public function getSidebarAssignmentsById(): array
    {
        return $this->sidebarAssignmentsById;
    }

    public function getActiveSidebarAssignments(): array
    {
        return $this->activeSidebarAssignments;
    }

    public function getVariationsById(): array
    {
        return $this->variationsById;
    }

    public function getActiveVariations(): array
    {
        return $this->activeVariations;
    }

    public function getId(): string
    {
        return $this->id;
    }

    public function getVersion(): int
    {
        return $this->version;
    }

    public function getActiveId(): string
    {
        return $this->activeId;
    }

    public function getSettingsById(): array
    {
        return $this->settingsById;
    }

    public function getAreasById(): array
    {
        return $this->areasById;
    }

    public function getActiveAreas(): array
    {
        return $this->activeAreas;
    }

    public function getActiveSettings(): array
    {
        return $this->activeSettings;
    }
}
