<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Domain;

/** Versions of the Composer packages that ship the plugins. */
interface InstalledPackages
{
    /** The installed version, such as "1.2.0" or "dev-main", or null when the package is not installed. */
    public function version(string $package): ?string;
}
