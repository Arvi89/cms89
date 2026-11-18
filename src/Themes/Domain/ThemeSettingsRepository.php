<?php

declare(strict_types=1);

namespace App\Themes\Domain;

interface ThemeSettingsRepository
{
    public function get(): ?ThemeSettings;

    public function save(ThemeSettings $settings): void;
}
