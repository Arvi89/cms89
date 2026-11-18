<?php

declare(strict_types=1);

namespace App\Plugins\Domain;

interface PluginStateRepository
{
    public function find(string $id): ?PluginState;

    public function save(PluginState $state): void;
}
