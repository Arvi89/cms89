<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Application;

use Cms89\Cms\Identity\Domain\AccountSettings;
use Cms89\Cms\Identity\Domain\AccountSettingsRepository;

final readonly class RegistrationSettings
{
    public function __construct(private AccountSettingsRepository $settings)
    {
    }

    public function get(): AccountSettingsView
    {
        $settings = $this->settings->get();

        return new AccountSettingsView($settings?->isRegistrationEnabled() ?? false, $settings?->getVersion() ?? 0);
    }

    public function configure(bool $enabled, int $version): void
    {
        $settings = $this->settings->get();
        if (($settings?->getVersion() ?? 0) !== $version) {
            throw new UserConflict();
        }
        if (null !== $settings && $enabled === $settings->isRegistrationEnabled()) {
            return;
        }
        $settings ??= new AccountSettings();
        $settings->configure($enabled);
        $this->settings->save($settings);
    }
}
