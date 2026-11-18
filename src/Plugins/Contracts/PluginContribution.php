<?php

declare(strict_types=1);

namespace App\Plugins\Contracts;

/** Marks a contribution whose runtime behavior follows its owning plugin. */
interface PluginContribution
{
    public function pluginId(): string;
}
