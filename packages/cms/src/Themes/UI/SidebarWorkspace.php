<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI;

use Cms89\Cms\Themes\Application\ThemeAreaConfiguration;
use Cms89\Cms\Themes\Application\ThemeHomepageKind;
use Cms89\Cms\Themes\Application\ThemePreviewTargets;
use Cms89\Cms\Themes\Application\ThemeSidebarAssignments;
use Cms89\Cms\Themes\Application\ThemeSidebarConfiguration;
use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\Contracts\ThemeState;
use Cms89\Cms\Themes\UI\Form\SidebarAssignmentsType;
use Symfony\Component\Form\FormFactoryInterface;
use Symfony\Component\Form\FormInterface;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

final readonly class SidebarWorkspace
{
    private const CONTEXTS = [
        'page' => ['label' => 'Pages', 'help' => 'Regular pages follow these rules unless a page has an explicit exception.'],
        'post' => ['label' => 'Blog posts', 'help' => 'Individual blog posts follow these rules.'],
        'archive' => ['label' => 'Blog and archives', 'help' => 'The blog listing, categories, tags and search results follow these rules.'],
        'home' => ['label' => 'Homepage', 'help' => 'Follow the page or archive rule for each region, or choose a homepage-only arrangement.'],
    ];

    public function __construct(
        private ThemeSidebarAssignments $assignments,
        private ThemeSidebarConfiguration $sidebars,
        private ThemeAreaConfiguration $areas,
        private FormFactoryInterface $forms,
        private UrlGeneratorInterface $urls,
        private ThemePreviewTargets $previews,
        private ThemeHomepageKind $homepage,
    ) {
    }

    public function view(
        Theme $theme,
        ThemeState $state,
        ?array $variation = null,
        string $returnTo = 'sidebars',
        ?string $region = null,
    ): array {
        $policies = ThemeSidebarConfiguration::policies($theme);
        $variations = $this->sidebars->resolve($theme, $state->variationsById[$theme->id] ?? []);
        $assignments = $this->assignments->resolve($theme, $state->sidebarAssignmentsById[$theme->id] ?? [], $variations);
        $contexts = array_intersect_key(self::CONTEXTS, array_flip($this->assignments->contexts($theme)));
        $active = $state->activeId === $theme->id;
        $area = $variation['area'] ?? $region ?? array_key_first($policies);
        $draftAreas = $this->areas->resolve($theme, $state->areasById[$theme->id] ?? []);
        $liveAreas = $active ? $this->areas->resolve($theme, $state->activeAreas) : [];
        $liveVariations = $active ? $this->sidebars->resolve($theme, $state->activeVariations) : [];
        $liveAssignments = $active ? $this->assignments->resolve($theme, $state->activeSidebarAssignments, $liveVariations) : [];
        $regions = [];
        foreach ($policies as $id => $policy) {
            $usage = [];
            foreach ($contexts as $key => $definition) {
                if (in_array($key, $policy['contexts'], true)) {
                    $usage[$assignments[$key][$id] ?? 'theme'][] = $definition['label'];
                }
            }
            $regions[$id] = [
                ...$theme->areas[$id], ...$policy, 'usage' => $usage,
                'count' => count($draftAreas[$id] ?? []),
            ];
        }
        $targets = [];
        $allowedContexts = 'areas' === $returnTo ? ($policies[$area]['contexts'] ?? []) : array_keys($contexts);
        foreach ($this->previews->all() as $target) {
            $kind = match (true) {
                'home' === $target->id => 'home',
                'blog-index' === $target->id => 'archive',
                str_starts_with($target->id, 'post-') => 'post',
                str_starts_with($target->id, 'page-') => 'page',
                default => null,
            };
            if (null === $kind || isset($targets[$kind])) {
                continue;
            }
            $supported = in_array($kind, $allowedContexts, true)
                || ('home' === $kind && in_array($this->homepage->kind(), $allowedContexts, true));
            if (!$supported) {
                continue;
            }
            $parts = explode('#', $target->url, 2);
            $preview = $parts[0].(str_contains($parts[0], '?') ? '&' : '?').'theme_preview='.rawurlencode($theme->id);
            $forced = 'areas' === $returnTo
                ? '&sidebar_preview='.($variation['id'] ?? 'area').'&sidebar_area='.rawurlencode($area)
                : '';
            $fragment = isset($parts[1]) ? '#'.$parts[1] : '';
            $targets[$kind] = [
                'label' => self::CONTEXTS[$kind]['label'], 'title' => $target->label,
                'assignmentUrl' => $preview.$fragment, 'url' => $preview.$forced.$fragment,
            ];
        }

        return [
            'sidebar_active' => $active,
            'sidebar_pending' => $active && (array_intersect_key($draftAreas, $policies) !== array_intersect_key($liveAreas, $policies) || $variations !== $liveVariations || $assignments !== $liveAssignments),
            'sidebar_regions' => $regions, 'sidebar_multi' => count($policies) > 1,
            'sidebar_region' => $area, 'sidebar_contexts' => $contexts,
            'sidebar_usage' => $regions[$area]['usage'] ?? [],
            'sidebar_previews' => $targets,
            'sidebar_assignment_form' => $this->assignmentsForm($theme, $state, $assignments, $contexts, $variations, $returnTo, $variation['id'] ?? null, $region)->createView(),
        ];
    }

    public function assignmentsForm(
        Theme $theme,
        ThemeState $state,
        ?array $assignments = null,
        ?array $contexts = null,
        ?array $variations = null,
        string $returnTo = 'sidebars',
        ?string $variation = null,
        ?string $region = null,
    ): FormInterface {
        $policies = ThemeSidebarConfiguration::policies($theme);
        $variations ??= $this->sidebars->resolve($theme, $state->variationsById[$theme->id] ?? []);
        $assignments ??= $this->assignments->resolve($theme, $state->sidebarAssignmentsById[$theme->id] ?? [], $variations);
        $contexts ??= array_intersect_key(self::CONTEXTS, array_flip($this->assignments->contexts($theme)));
        $regions = [];
        foreach ($policies as $area => $policy) {
            $choices = ['Theme layout' => 'theme'];
            if ($policy['allowNone']) {
                $choices['No sidebar'] = 'none';
            }
            $choices['Default sidebar blocks'] = 'area';
            if ($policy['allowVariations']) {
                $named = [];
                foreach ($variations as $namedSidebar) {
                    if ($namedSidebar['area'] === $area) {
                        $named[$namedSidebar['name']] = $namedSidebar['id'];
                    }
                }
                if ([] !== $named) {
                    $choices['Reusable sidebars'] = $named;
                }
            }
            $regions[$area] = ['label' => $theme->areas[$area]['label'], 'contexts' => $policy['contexts'], 'choices' => $choices];
        }
        $single = 1 === count($policies);
        if ($single) {
            $assignments = $this->assignments->forArea($theme, $assignments, array_key_first($policies));
        }

        return $this->forms->createNamed('sidebar_assignments', SidebarAssignmentsType::class, [...$assignments, 'version' => $state->version, 'returnTo' => $returnTo, 'variation' => $variation, 'region' => $region], [
            'action' => $this->urls->generate('admin_theme_sidebar_assignments', ['id' => $theme->id]),
            'contexts' => $contexts, 'regions' => $regions, 'single_region' => $single, 'can_publish' => $state->activeId === $theme->id,
        ]);
    }
}
