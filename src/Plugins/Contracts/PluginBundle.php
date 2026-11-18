<?php

declare(strict_types=1);

namespace App\Plugins\Contracts;

/** Installed Symfony bundles may expose attributed routes through config/routes.php. */
interface PluginBundle
{
    public function pluginId(): string;
}
