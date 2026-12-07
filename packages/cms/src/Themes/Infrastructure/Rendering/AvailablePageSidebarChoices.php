<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Infrastructure\Rendering;

use Cms89\Cms\Content\Contracts\PageSidebarPolicy;
use Cms89\Cms\Content\Contracts\SidebarPreference;
use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Site\Contracts\SiteNavigation;
use Cms89\Cms\Themes\Application\ThemeManager;
use Cms89\Cms\Themes\Application\ThemeSidebarAssignments;
use Cms89\Cms\Themes\Application\ThemeSidebarConfiguration;
use Cms89\Cms\Themes\Contracts\PageSidebarChoices;
use Cms89\Cms\Themes\Contracts\ThemeCatalog;
use Cms89\Cms\Themes\Contracts\ThemeDesign;
use Cms89\Cms\Themes\Contracts\ThemeMissing;
use Cms89\Cms\Themes\Contracts\ThemeView;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireServiceClosure;

#[AsAlias(PageSidebarChoices::class)]
#[AsAlias(PageSidebarPolicy::class)]
final readonly class AvailablePageSidebarChoices implements PageSidebarChoices, PageSidebarPolicy
{
    public function __construct(
        private ThemeManager $manager,
        private ThemeCatalog $catalog,
        private ThemeSidebarConfiguration $sidebars,
        private ThemeSidebarAssignments $assignments = new ThemeSidebarAssignments(),
        #[AutowireServiceClosure(SiteNavigation::class)] private ?\Closure $site = null,
    ) {
    }

    public function options(array $stored = [], ?string $pageId = null, ?string $routeKey = null): array
    {
        $view = $this->active();
        [$kind, $isHome] = $this->context($pageId, $routeKey);
        $contextLabel = $isHome ? 'Homepage' : match ($kind) {
            'post' => 'Blog posts', 'archive' => 'Blog archives', default => 'Pages',
        };
        $available = true;
        try {
            $normalized = SidebarPreference::normalize($stored);
            $entries = SidebarPreference::areas($normalized);
        } catch (UserFacingError) {
            $normalized = $entries = [];
            $available = false;
        }
        $unknown = [];
        foreach ($entries as $area => $entry) {
            if (null === $this->explicit($entry, $view, $kind, $isHome)) {
                $available = false;
            }
            if (null === $this->area($area, $view)) {
                $unknown[] = $area;
            }
        }
        $inherited = $this->assignments->selections($view->theme, $view->sidebarAssignments, $view->variations, $kind, $isHome);
        $regions = [];
        foreach (ThemeSidebarConfiguration::policies($view->theme) as $area => $policy) {
            $entry = $this->entry($entries, $area, $view);
            // A legacy choice from a former theme remains visible as an unavailable primary override.
            if ([] === $regions && null === $entry && [] !== $unknown && !isset($normalized['areas'])) {
                $entry = $normalized;
            }
            $supported = $this->supported($policy, $kind, $isHome);
            $variations = [];
            if ($supported && $policy['allowVariations']) {
                foreach ($view->variations as $variation) {
                    if ($variation['area'] === $area) {
                        $variations[] = ['id' => $variation['id'], 'name' => $variation['name'],
                            'choice' => ['mode' => 'variation', 'theme' => $view->theme->id, 'area' => $area, 'variationId' => $variation['id']]];
                    }
                }
            }
            $selection = $inherited[$area];
            $regions[] = [
                'supported' => $supported, 'theme' => $view->theme->id, 'area' => $area,
                'aliases' => $view->theme->areas[$area]['aliases'] ?? [], 'label' => $view->theme->areas[$area]['label'],
                'allowNone' => $supported && $policy['allowNone'], 'allowVariations' => $supported && $policy['allowVariations'],
                'variations' => $variations, 'available' => null === $entry || null !== $this->explicit($entry, $view, $kind, $isHome),
                'contextLabel' => $contextLabel,
                'inheritedLabel' => match ($selection['mode']) {
                    'none' => 'No sidebar', 'area' => 'Default sidebar blocks',
                    'variation' => $view->variations[$selection['variationId']]['name'] ?? 'Theme layout',
                    default => 'Theme layout',
                },
                'inheritedMode' => 'default' === $selection['mode'] ? 'theme' : $selection['mode'],
            ];
        }
        $primary = $regions[0] ?? [
            'supported' => false, 'theme' => $view->theme->id, 'area' => null, 'aliases' => [], 'label' => 'Sidebar',
            'allowNone' => false, 'allowVariations' => false, 'variations' => [], 'available' => $available,
            'contextLabel' => $contextLabel, 'inheritedLabel' => 'Theme layout', 'inheritedMode' => 'theme',
        ];

        return [...$primary, 'supported' => (bool) array_filter($regions, static fn (array $region): bool => $region['supported']),
            'available' => $available, 'regions' => $regions];
    }

    public function validate(
        array $choice,
        ?string $pageId = null,
        ?string $routeKey = null,
        array $previous = [],
    ): array {
        $choice = SidebarPreference::normalize($choice);
        if ([] === $choice) {
            return [];
        }
        try {
            $old = SidebarPreference::areas($previous);
        } catch (UserFacingError) {
            $old = [];
        }
        [$kind, $isHome] = $this->context($pageId, $routeKey);
        $view = $this->active();
        $validated = $seen = [];
        foreach (SidebarPreference::areas($choice) as $area => $entry) {
            $resolved = $this->explicit($entry, $view, $kind, $isHome);
            if ($entry === ($old[$area] ?? null)) {
                $target = $area;
            } elseif (null !== $resolved) {
                $entry['area'] = $target = $resolved['area'];
            } else {
                throw new UserFacingError('This sidebar choice is not available in the published theme. Follow the site default or choose another available sidebar.');
            }
            $canonical = $this->area($target, $view) ?? $target;
            if (isset($seen[$canonical])) {
                throw new UserFacingError('Choose only one sidebar preference for each region.');
            }
            $seen[$canonical] = true;
            $validated[$target] = $entry;
        }

        return isset($choice['areas']) ? SidebarPreference::normalize(['areas' => $validated]) : reset($validated);
    }

    /** Legacy templates consume the primary region's selection. */
    public function resolve(array $choice, ThemeView $view, string $kind = 'page', bool $isHome = false): array
    {
        $selections = $this->resolveAll($choice, $view, $kind, $isHome);

        return [] === $selections ? ['mode' => 'default', 'area' => null, 'variationId' => null] : reset($selections);
    }

    public function resolveAll(array $choice, ThemeView $view, string $kind = 'page', bool $isHome = false): array
    {
        $selections = $this->assignments->selections($view->theme, $view->sidebarAssignments, $view->variations, $kind, $isHome);
        try {
            $entries = SidebarPreference::areas($choice);
        } catch (UserFacingError) {
            return $selections;
        }
        foreach (array_keys($selections) as $area) {
            $entry = $this->entry($entries, $area, $view);
            if (null !== $entry && null !== ($explicit = $this->explicit($entry, $view, $kind, $isHome))) {
                $selections[$area] = $explicit;
            }
        }

        return $selections;
    }

    private function entry(array $entries, string $area, ThemeView $view): ?array
    {
        foreach ([$area, ...($view->theme->areas[$area]['aliases'] ?? [])] as $key) {
            if (isset($entries[$key])) {
                return $entries[$key];
            }
        }

        return null;
    }

    /** Explicit choices are validated independently of each region's inherited fallback. */
    private function explicit(array $choice, ThemeView $view, string $kind, bool $isHome): ?array
    {
        $area = $this->area($choice['area'], $view);
        $policy = null === $area ? null : ThemeSidebarConfiguration::policies($view->theme)[$area];
        if (!$this->supported($policy, $kind, $isHome) || $choice['theme'] !== $view->theme->id) {
            return null;
        }
        if ('none' === $choice['mode'] && $policy['allowNone']) {
            return ['mode' => 'none', 'area' => $area, 'variationId' => null];
        }
        if ('variation' === $choice['mode'] && $policy['allowVariations']) {
            $id = $choice['variationId'];
            if (($view->variations[$id]['area'] ?? null) === $area) {
                return ['mode' => 'variation', 'area' => $area, 'variationId' => $id];
            }
        }

        return null;
    }

    private function area(string $stored, ThemeView $view): ?string
    {
        foreach (ThemeSidebarConfiguration::policies($view->theme) as $area => $policy) {
            if (in_array($stored, [$area, ...($view->theme->areas[$area]['aliases'] ?? [])], true)) {
                return $area;
            }
        }

        return null;
    }

    private function supported(?array $policy, string $kind, bool $isHome): bool
    {
        return null !== $policy && (in_array($kind, $policy['contexts'], true) || $isHome && in_array('home', $policy['contexts'], true));
    }

    /** Module-owned route identities are interpreted at this integration boundary. */
    private function context(?string $pageId, ?string $routeKey): array
    {
        return ['blog.index' === $routeKey ? 'archive' : 'page', null !== $pageId && null !== $this->site && ($this->site)()->homepageId() === $pageId];
    }

    private function active(): ThemeView
    {
        $state = $this->manager->state();
        try {
            $theme = $this->catalog->get($state->activeId);
        } catch (ThemeMissing|UserFacingError) {
            $theme = $this->catalog->get('evergreen');
        }
        $same = $theme->id === $state->activeId;
        $variations = $this->sidebars->resolve($theme, $same ? $state->activeVariations : []);
        try {
            $settings = ThemeDesign::resolve($theme, $same ? $state->activeSettings : []);
        } catch (UserFacingError) {
            $settings = ThemeDesign::resolve($theme);
        }

        return new ThemeView($theme, $settings, variations: $variations, sidebarAssignments: $this->assignments->resolve($theme, $same ? $state->activeSidebarAssignments : [], $variations));
    }
}
