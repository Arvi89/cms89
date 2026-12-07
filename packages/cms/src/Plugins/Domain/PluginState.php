<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Domain;

final class PluginState
{
    private int $version = 1;
    private bool $enabled = false;
    private array $settings = [];

    public function __construct(private string $id)
    {
    }

    public function configure(array $settings): void
    {
        $this->settings = $settings;
    }

    public function setEnabled(bool $enabled): void
    {
        $this->enabled = $enabled;
    }

    public function getId(): string
    {
        return $this->id;
    }

    public function getVersion(): int
    {
        return $this->version;
    }

    public function isEnabled(): bool
    {
        return $this->enabled;
    }

    public function getSettings(): array
    {
        return $this->settings;
    }
}
