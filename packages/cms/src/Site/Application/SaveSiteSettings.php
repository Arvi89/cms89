<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Application;

use Cms89\Cms\Identity\Contracts\RegistrationConflict;
use Cms89\Cms\Identity\Contracts\VisitorRegistration;
use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Site\Contracts\SettingsConflict;
use Cms89\Cms\Site\Contracts\SiteConfiguration;
use Cms89\Cms\Site\Domain\SiteSettingsRepository;

/** Saves the Site settings screen as one change: the site's identity and whether visitors may create accounts. */
final readonly class SaveSiteSettings
{
    public function __construct(
        private SiteSettingsRepository $settings,
        private SiteConfiguration $configuration,
        private VisitorRegistration $registration,
    ) {
    }

    /**
     * @param array<string, mixed> $identity
     *
     * @throws SettingsConflict     when the site settings were saved again after $version was read
     * @throws RegistrationConflict when the registration choice was saved again after $registrationVersion was read
     * @throws UserFacingError      when a value is not accepted
     */
    public function save(int $version, array $identity, bool $registrationOpen, int $registrationVersion): void
    {
        $this->settings->transactional(function () use ($version, $identity, $registrationOpen, $registrationVersion): void {
            $this->registration->choose($registrationOpen, $registrationVersion);
            $this->configuration->saveIdentity($version, $identity);
        });
    }
}
