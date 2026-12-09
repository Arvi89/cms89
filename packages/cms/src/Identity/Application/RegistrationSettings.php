<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Application;

use Cms89\Cms\Identity\Contracts\RegistrationConflict;
use Cms89\Cms\Identity\Contracts\VisitorRegistration;
use Cms89\Cms\Identity\Domain\AccountSettings;
use Cms89\Cms\Identity\Domain\AccountSettingsRepository;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(VisitorRegistration::class)]
final readonly class RegistrationSettings implements VisitorRegistration
{
    public function __construct(private AccountSettingsRepository $settings)
    {
    }

    public function isOpen(): bool
    {
        return $this->settings->get()?->isRegistrationEnabled() ?? false;
    }

    public function version(): int
    {
        return $this->settings->get()?->getVersion() ?? 0;
    }

    public function choose(bool $open, int $version): void
    {
        $settings = $this->settings->get();
        if (($settings?->getVersion() ?? 0) !== $version) {
            throw new RegistrationConflict();
        }
        if (null !== $settings && $open === $settings->isRegistrationEnabled()) {
            return;
        }
        $settings ??= new AccountSettings();
        $settings->configure($open);
        try {
            $this->settings->save($settings);
        } catch (UserConflict) {
            throw new RegistrationConflict();
        }
    }
}
