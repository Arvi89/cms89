<?php

declare(strict_types=1);

namespace App\Identity\Domain;

interface AccountSettingsRepository
{
    public function get(): ?AccountSettings;

    public function save(AccountSettings $settings): void;
}
