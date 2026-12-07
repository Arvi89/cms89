<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Domain;

interface ProviderSettingsRepository
{
    /** The saved settings as they are now in storage, or null before anything is saved. */
    public function get(): ?ProviderSettings;

    /** @throws \Cms89\Cms\Ai\Contracts\AiSettingsChanged when another request saved first */
    public function save(ProviderSettings $settings): void;
}
