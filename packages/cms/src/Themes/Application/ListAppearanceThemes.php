<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Application;

use Cms89\Cms\Themes\Contracts\AppearanceThemes;
use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\Contracts\ThemeCatalog;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(AppearanceThemes::class)]
final readonly class ListAppearanceThemes implements AppearanceThemes
{
    public function __construct(
        private ThemeCatalog $catalog,
        private ThemeManager $manager,
    ) {
    }

    public function listed(): array
    {
        return $this->split()[0];
    }

    public function removed(): array
    {
        return $this->split()[1];
    }

    /** @return array{list<Theme>, list<Theme>} */
    private function split(): array
    {
        $state = $this->manager->state();
        $listed = $removed = [];
        foreach ($this->catalog->installed() as $theme) {
            if ($theme->id !== $state->activeId && in_array($theme->id, $state->hiddenIds, true)) {
                $removed[] = $theme;
            } else {
                $listed[] = $theme;
            }
        }

        return [$listed, $removed];
    }
}
