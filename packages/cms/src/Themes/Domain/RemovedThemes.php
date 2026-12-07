<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Domain;

interface RemovedThemes
{
    /** @return list<string> the IDs of the included themes removed from Appearance */
    public function ids(): array;

    public function add(string $themeId): void;

    public function forget(string $themeId): void;
}
