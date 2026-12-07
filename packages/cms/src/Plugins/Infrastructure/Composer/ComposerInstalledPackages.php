<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Infrastructure\Composer;

use Cms89\Cms\Plugins\Domain\InstalledPackages;
use Composer\InstalledVersions;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(InstalledPackages::class)]
final class ComposerInstalledPackages implements InstalledPackages
{
    public function version(string $package): ?string
    {
        if (!InstalledVersions::isInstalled($package)) {
            return null;
        }
        $version = InstalledVersions::getPrettyVersion($package);

        // Tags are usually written "v1.2.0"; the admin shows "1.2.0".
        return null === $version ? null : (preg_replace('/^v(?=\d)/', '', $version) ?? $version);
    }
}
