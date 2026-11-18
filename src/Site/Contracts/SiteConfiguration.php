<?php

declare(strict_types=1);

namespace App\Site\Contracts;

interface SiteConfiguration
{
    public function get(): SiteSettingsView;

    public function saveIdentity(int $version, array $identity): SiteSettingsView;

    /** @param list<array<string, mixed>> $items */
    public function save(int $version, ?string $homepageId, array $items): SiteSettingsView;
}
