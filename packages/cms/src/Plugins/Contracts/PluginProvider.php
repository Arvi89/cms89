<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

/** Installed plugins retain their schema and settings validator while disabled. */
interface PluginProvider
{
    public function definition(): PluginDefinition;

    public function normalizeSettings(array $settings): array;
}
