<?php

declare(strict_types=1);

namespace App\Site\Domain;

interface SiteSettingsRepository
{
    public function get(): ?SiteSettings;

    public function save(SiteSettings $settings): void;
}
