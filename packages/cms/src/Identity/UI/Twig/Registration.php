<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\UI\Twig;

use Cms89\Cms\Identity\Application\RegistrationSettings;
use Twig\Attribute\AsTwigFunction;

final readonly class Registration
{
    public function __construct(private RegistrationSettings $settings)
    {
    }

    #[AsTwigFunction('registration_enabled')]
    public function enabled(): bool
    {
        return $this->settings->get()->registrationEnabled;
    }
}
