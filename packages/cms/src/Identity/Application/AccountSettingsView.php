<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Application;

final readonly class AccountSettingsView
{
    public function __construct(public bool $registrationEnabled, public int $version)
    {
    }
}
