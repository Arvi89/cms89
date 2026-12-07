<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Domain;

interface AccountSettingsRepository
{
    public function get(): ?AccountSettings;

    public function save(AccountSettings $settings): void;
}
