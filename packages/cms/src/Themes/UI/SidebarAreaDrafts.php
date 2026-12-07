<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI;

use Cms89\Cms\Themes\Application\ThemeAreaConfiguration;
use Cms89\Cms\Themes\Application\ThemeManager;
use Cms89\Cms\Themes\Application\ThemeSidebarConfiguration;
use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\Contracts\ThemeState;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

/**
 * Reads and saves the block lists edited on the theme areas screens: the theme's own areas,
 * or a single sidebar variation when one is chosen.
 */
final readonly class SidebarAreaDrafts
{
    public function __construct(
        private ThemeManager $manager,
        private ThemeAreaConfiguration $configuration,
        private ThemeSidebarConfiguration $sidebars,
    ) {
    }

    /**
     * @return array{areas: array<string, list<array<string, mixed>>>, variation: array<string, mixed>|null}
     */
    public function context(Theme $theme, ThemeState $state, ?string $variation): array
    {
        if (null === $variation) {
            return ['areas' => $this->configuration->resolve($theme, $state->areasById[$theme->id] ?? []), 'variation' => null];
        }
        $current = $this->sidebars->resolve($theme, $state->variationsById[$theme->id] ?? [])[$variation]
            ?? throw new NotFoundHttpException('This sidebar variation is unavailable.');

        return ['areas' => [$current['area'] => $current['blocks']], 'variation' => $current];
    }

    /**
     * Whether the draft differs from what the active theme currently shows.
     *
     * @param array{areas: array<string, list<array<string, mixed>>>, variation: array<string, mixed>|null} $context
     */
    public function hasSavedChanges(Theme $theme, ThemeState $state, array $context, ?string $variation): bool
    {
        if ($state->activeId !== $theme->id) {
            return false;
        }

        return null === $context['variation']
            ? $context['areas'] !== $this->configuration->resolve($theme, $state->activeAreas)
            : ($state->activeVariations[$variation] ?? null) !== $context['variation'];
    }

    /** @param array<string, mixed> $areas */
    public static function requireArea(array $areas, string $area): void
    {
        if (!array_key_exists($area, $areas)) {
            throw new NotFoundHttpException('This variation belongs to a different area.');
        }
    }

    /** @param list<array<string, mixed>> $blocks */
    public static function blockIndex(array $blocks, string $id): int
    {
        foreach ($blocks as $index => $block) {
            if ($block['id'] === $id) {
                return $index;
            }
        }

        throw new NotFoundHttpException();
    }

    /**
     * @param array<string, list<array<string, mixed>>> $areas
     * @param array<string, mixed>|null                 $variation
     */
    public function save(Theme $theme, array $areas, int $version, ?array $variation): ThemeState
    {
        return null === $variation
            ? $this->manager->saveAreas($theme->id, $areas, $version)
            : $this->manager->saveVariation($theme->id, $variation['id'], $variation['name'], $areas[$variation['area']], $version, $variation['area']);
    }
}
