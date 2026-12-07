<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

/** Marks a contribution whose runtime behavior follows its owning plugin. */
interface PluginContribution
{
    public function pluginId(): string;
}
