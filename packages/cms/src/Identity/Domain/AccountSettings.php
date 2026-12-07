<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Domain;

final class AccountSettings
{
    private string $id = 'accounts';
    private bool $registrationEnabled = false;
    private int $version = 1;

    public function getId(): string
    {
        return $this->id;
    }

    public function getVersion(): int
    {
        return $this->version;
    }

    public function isRegistrationEnabled(): bool
    {
        return $this->registrationEnabled;
    }

    public function configure(bool $enabled): void
    {
        $this->registrationEnabled = $enabled;
    }
}
