<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Application;

use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\Contracts\ThemeCatalog;
use Cms89\Cms\Themes\Contracts\ThemeConflict;
use Cms89\Cms\Themes\Contracts\ThemeDesign;
use Cms89\Cms\Themes\Contracts\ThemeInvalid;
use Cms89\Cms\Themes\Contracts\ThemeState;
use Cms89\Cms\Themes\Domain\RemovedThemes;
use Cms89\Cms\Themes\Domain\ThemeSettings;
use Cms89\Cms\Themes\Domain\ThemeSettingsRepository;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\Lock\LockFactory;

#[AsAlias(ThemeManager::class)]
final readonly class ManageThemes implements ThemeManager
{
    public function __construct(
        private ThemeSettingsRepository $settings,
        private ThemeCatalog $catalog,
        private ThemePackages $packages,
        private ThemeTemplateValidator $validator,
        private LockFactory $locks,
        private ?ThemeAreaConfiguration $areas = null,
        private ?ThemeSidebarConfiguration $sidebars = null,
        private ?ThemeSidebarAssignments $assignments = null,
        private ?RemovedThemes $removed = null,
    ) {
    }

    public function state(): ThemeState
    {
        $settings = $this->settings->get();

        return new ThemeState($settings?->getActiveId() ?? 'evergreen', $settings?->getVersion() ?? 0, $settings?->getSettingsById() ?? [], $settings?->getActiveSettings() ?? [], $settings?->getAreasById() ?? [], $settings?->getActiveAreas() ?? [], $settings?->getVariationsById() ?? [], $settings?->getActiveVariations() ?? [], $settings?->getSidebarAssignmentsById() ?? [], $settings?->getActiveSidebarAssignments() ?? [], $this->removed?->ids() ?? []);
    }

    public function install(string $zipPath): Theme
    {
        return $this->locked(function () use ($zipPath): Theme {
            $theme = $this->packages->install($zipPath);
            // Uploading a theme that was removed from Appearance shows it again.
            $this->removed?->forget($theme->id);

            return $theme;
        });
    }

    public function saveSettings(string $id, array $settings, int $version): ThemeState
    {
        return $this->locked(function () use ($id, $settings, $version): ThemeState {
            $theme = $this->catalog->get($id);
            $entity = $this->current($version);
            $previous = ThemeDesign::resolve($theme, $entity->getSettingsById()[$id] ?? []);
            $editable = array_intersect_key($previous, ThemeDesign::controls($theme));
            $entity->saveDesign($id, ThemeDesign::submit($theme, [...$editable, ...$settings]));
            $this->settings->save($entity);

            return $this->state();
        });
    }

    public function saveAreas(string $id, array $areas, int $version): ThemeState
    {
        return $this->locked(function () use ($id, $areas, $version): ThemeState {
            $theme = $this->catalog->get($id);
            $entity = $this->current($version);
            $configuration = $this->areaConfiguration();
            $storedAreas = $entity->getAreasById()[$id] ?? [];
            $normalized = $configuration->submitChanges($theme, is_array($storedAreas) ? $storedAreas : [], $areas);
            $storedVariations = $entity->getVariationsById()[$id] ?? [];
            $this->sidebarConfiguration()->checkTotal($normalized, $this->sidebarConfiguration()->resolve($theme, is_array($storedVariations) ? $storedVariations : []));
            $entity->saveAreas($id, $normalized);
            $this->settings->save($entity);

            return $this->state();
        });
    }

    public function saveVariation(
        string $id,
        string $variationId,
        string $name,
        array $blocks,
        int $version,
        ?string $area = null,
    ): ThemeState {
        return $this->locked(function () use ($id, $variationId, $name, $blocks, $version, $area): ThemeState {
            $theme = $this->catalog->get($id);
            $policies = ThemeSidebarConfiguration::policies($theme);
            if (!preg_match('/^[a-f0-9]{32}$/D', $variationId)) {
                throw new ThemeInvalid('Use a valid sidebar variation ID.');
            }
            $entity = $this->current($version);
            $configuration = $this->sidebarConfiguration();
            $stored = $entity->getVariationsById()[$id] ?? [];
            $previous = $configuration->resolve($theme, is_array($stored) ? $stored : []);
            $area ??= $previous[$variationId]['area'] ?? array_key_first($policies);
            if (null === $area || !($policies[$area]['allowVariations'] ?? false)) {
                throw new ThemeInvalid('This sidebar region does not allow named variations.');
            }
            if (isset($previous[$variationId]) && $previous[$variationId]['area'] !== $area) {
                throw new ThemeInvalid('An existing sidebar belongs to its original region. Create a copy for another region.');
            }
            $variations = $configuration->submit($theme, [...$previous, $variationId => [
                'id' => $variationId, 'name' => $name, 'area' => $area, 'blocks' => $blocks,
            ]]);
            $storedAreas = $entity->getAreasById()[$id] ?? [];
            $configuration->checkTotal($this->areaConfiguration()->resolve($theme, is_array($storedAreas) ? $storedAreas : []), $variations);
            $entity->saveVariations($id, $variations);
            $this->settings->save($entity);

            return $this->state();
        });
    }

    public function removeVariation(string $id, string $variationId, int $version): ThemeState
    {
        return $this->locked(function () use ($id, $variationId, $version): ThemeState {
            $theme = $this->catalog->get($id);
            $entity = $this->current($version);
            $stored = $entity->getVariationsById()[$id] ?? [];
            $variations = $this->sidebarConfiguration()->resolve($theme, is_array($stored) ? $stored : []);
            if (!isset($variations[$variationId])) {
                throw new ThemeInvalid('This sidebar variation is no longer available.');
            }
            $assignments = $this->assignmentConfiguration()->resolve($theme, $entity->getSidebarAssignmentsById()[$id] ?? [], $variations);
            foreach ($assignments as $context => $regions) {
                foreach ($regions as $area => $choice) {
                    if ($choice === $variationId) {
                        $assignments[$context][$area] = 'theme';
                    }
                }
            }
            unset($variations[$variationId]);
            $entity->saveVariations($id, $variations);
            $entity->saveSidebarAssignments($id, $assignments);
            $this->settings->save($entity);

            return $this->state();
        });
    }

    public function saveSidebarAssignments(string $id, array $assignments, int $version): ThemeState
    {
        return $this->locked(function () use ($id, $assignments, $version): ThemeState {
            $theme = $this->catalog->get($id);
            $entity = $this->current($version);
            $variations = $this->sidebarConfiguration()->resolve($theme, $entity->getVariationsById()[$id] ?? []);
            $entity->saveSidebarAssignments($id, $this->assignmentConfiguration()->submit($theme, $assignments, $variations));
            $this->settings->save($entity);

            return $this->state();
        });
    }

    /** Publish shared sidebar work without applying other saved theme changes. */
    public function publishSidebars(string $id, int $version, ?array $assignments = null): ThemeState
    {
        return $this->locked(function () use ($id, $version, $assignments): ThemeState {
            $theme = $this->catalog->get($id);
            $entity = $this->current($version);
            if ($entity->getActiveId() !== $id) {
                throw new ThemeInvalid('Activate this theme before publishing its sidebars.');
            }
            $policies = ThemeSidebarConfiguration::policies($theme);
            if ([] === $policies) {
                throw new ThemeInvalid('This theme does not offer configurable sidebars.');
            }
            $this->validator->validate($theme);
            $draft = $this->areaConfiguration()->resolve($theme, $entity->getAreasById()[$id] ?? []);
            // Publish every declared sidebar together; unrelated regions keep their live snapshots.
            $areas = $entity->getActiveAreas();
            foreach ($policies as $area => $policy) {
                foreach ($theme->areas[$area]['aliases'] ?? [] as $alias) {
                    unset($areas[$alias]);
                }
                $areas[$area] = $draft[$area];
            }
            $variations = $this->sidebarConfiguration()->resolve($theme, $entity->getVariationsById()[$id] ?? []);
            $this->sidebarConfiguration()->checkTotal($areas, $variations);
            $assignments = null === $assignments
                ? $this->assignmentConfiguration()->resolve($theme, $entity->getSidebarAssignmentsById()[$id] ?? [], $variations)
                : $this->assignmentConfiguration()->submit($theme, $assignments, $variations);
            $entity->saveSidebarAssignments($id, $assignments);
            $entity->publishSidebars($areas, $variations, $assignments);
            $this->settings->save($entity);

            return $this->state();
        });
    }

    public function activate(string $id, int $version): ThemeState
    {
        return $this->locked(function () use ($id, $version): ThemeState {
            $theme = $this->catalog->get($id);
            $entity = $this->current($version);
            $this->validator->validate($theme);
            $design = ThemeDesign::resolve($theme, $entity->getSettingsById()[$id] ?? []);
            $configuration = $this->areaConfiguration();
            $configuration->normalizeDefaults($theme);
            $storedAreas = $entity->getAreasById()[$id] ?? [];
            $areas = $configuration->resolve($theme, is_array($storedAreas) ? $storedAreas : []);
            $storedVariations = $entity->getVariationsById()[$id] ?? [];
            $variations = $this->sidebarConfiguration()->resolve($theme, is_array($storedVariations) ? $storedVariations : []);
            $this->sidebarConfiguration()->checkTotal($areas, $variations);
            $assignments = $this->assignmentConfiguration()->resolve($theme, $entity->getSidebarAssignmentsById()[$id] ?? [], $variations);
            $entity->activate($id, $design, $areas, $variations, $assignments);
            $this->settings->save($entity);
            // The live theme is always listed in Appearance.
            $this->removed?->forget($id);

            return $this->state();
        });
    }

    public function remove(string $id, int $version): ThemeState
    {
        return $this->locked(function () use ($id, $version): ThemeState {
            $theme = $this->catalog->get($id);
            $entity = $this->current($version);
            if ($theme->bundled) {
                if ($entity->getActiveId() === $id || null === $this->removed) {
                    throw new ThemeInvalid('Activate another theme before removing this one.');
                }
                // Included themes come back with every CMS89 update, so they are hidden instead.
                $this->removed->add($id);

                return $this->state();
            }
            if (null !== $theme->bundledVersion) {
                // Removing an uploaded update of an included theme goes back to the included copy.
                // The theme ID stays available, so it may stay live and keeps its saved design.
                $this->packages->remove($theme);

                return $this->state();
            }
            if ($entity->getActiveId() === $id) {
                throw new ThemeInvalid('Activate another theme before removing this one.');
            }
            $this->packages->remove($theme, function () use ($entity, $id): void {
                $entity->forget($id);
                $this->settings->save($entity);
            });

            return $this->state();
        });
    }

    public function restore(string $id, int $version): ThemeState
    {
        return $this->locked(function () use ($id, $version): ThemeState {
            $this->catalog->get($id);
            $this->current($version);
            if (null === $this->removed || !in_array($id, $this->removed->ids(), true)) {
                throw new ThemeInvalid('This theme is already in Appearance.');
            }
            $this->removed->forget($id);

            return $this->state();
        });
    }

    private function assignmentConfiguration(): ThemeSidebarAssignments
    {
        return $this->assignments ?? new ThemeSidebarAssignments();
    }

    private function sidebarConfiguration(): ThemeSidebarConfiguration
    {
        return $this->sidebars ?? new ThemeSidebarConfiguration($this->areaConfiguration());
    }

    private function areaConfiguration(): ThemeAreaConfiguration
    {
        return $this->areas ?? new ThemeAreaConfiguration(new RegisteredSidebarBlockTypes([]));
    }

    private function current(int $version): ThemeSettings
    {
        $settings = $this->settings->get();
        if ($version < 0 || ($settings?->getVersion() ?? 0) !== $version) {
            throw new ThemeConflict();
        }

        return $settings ?? new ThemeSettings();
    }

    private function locked(callable $action): mixed
    {
        $lock = $this->locks->createLock('cms89.themes.manage', 30);
        if (!$lock->acquire()) {
            throw new ThemeConflict('Appearance is being updated. Try again shortly.');
        }
        try {
            return $action();
        } finally {
            $lock->release();
        }
    }
}
