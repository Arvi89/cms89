<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Infrastructure\Packages;

use Cms89\Cms\Themes\Contracts\Theme;
use Cms89\Cms\Themes\Contracts\ThemeCatalog;
use Cms89\Cms\Themes\Contracts\ThemeInvalid;
use Cms89\Cms\Themes\Contracts\ThemeMissing;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(ThemeCatalog::class)]
final class DirectoryThemeCatalog implements ThemeCatalog
{
    /** @var array<string, Theme> */
    private array $cache = [];

    public function __construct(private readonly ThemeDirectories $paths, private readonly ThemeManifest $manifests)
    {
    }

    public function installed(): array
    {
        $ids = [];
        foreach ([$this->paths->bundled, $this->paths->installed] as $directory) {
            foreach (glob($directory.'/*', GLOB_ONLYDIR) ?: [] as $path) {
                $ids[basename($path)] = true;
            }
        }
        $themes = [];
        foreach (array_keys($ids) as $id) {
            try {
                $themes[] = $this->get($id);
            } catch (ThemeInvalid|ThemeMissing) {
                // An incomplete/corrupt package must not break the theme chooser.
            }
        }
        usort($themes, static fn (Theme $a, Theme $b): int => strcasecmp($a->name, $b->name));

        return $themes;
    }

    public function get(string $id): Theme
    {
        if (!preg_match('/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/D', $id) || strlen($id) > 40) {
            throw new ThemeMissing();
        }
        if (isset($this->cache[$id])) {
            return $this->cache[$id];
        }
        $bundled = $this->paths->bundled.'/'.$id;
        if (is_dir($bundled) && !is_link($bundled)) {
            $theme = $this->manifests->read($bundled, true);
        } else {
            $directory = $this->paths->installed.'/'.$id;
            $versions = glob($directory.'/*', GLOB_ONLYDIR) ?: [];
            if (1 !== count($versions) || is_link($directory)) {
                throw new ThemeMissing();
            }
            $theme = $this->manifests->read($versions[0], false);
        }
        if ($theme->id !== $id) {
            throw new ThemeInvalid('Theme ID and installation directory do not match.');
        }

        return $this->cache[$id] = $theme;
    }

    public function forget(string $id): void
    {
        unset($this->cache[$id]);
    }
}
