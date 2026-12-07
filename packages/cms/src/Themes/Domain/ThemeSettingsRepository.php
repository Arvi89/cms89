<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Domain;

interface ThemeSettingsRepository
{
    public function get(): ?ThemeSettings;

    public function save(ThemeSettings $settings): void;
}
