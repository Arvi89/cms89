<?php

declare(strict_types=1);

namespace App\Themes\Infrastructure\Rendering;

use App\Themes\Contracts\Theme;
use App\Themes\Contracts\ThemeInvalid;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

final readonly class ThemeAssets
{
    public function __construct(private UrlGeneratorInterface $urls)
    {
    }

    public function homeUrl(): string
    {
        return $this->urls->generate('app_home');
    }

    public function url(Theme $theme, string $path): string
    {
        if (!preg_match('#^assets/[a-zA-Z0-9][a-zA-Z0-9/._-]*$#D', $path) || str_contains($path, '..') || str_contains($path, '//')) {
            throw new ThemeInvalid('Theme assets must be files below assets/.');
        }
        $file = realpath($theme->directory.'/'.$path);
        $root = realpath($theme->directory);
        if (false === $root || false === $file || !str_starts_with($file, $root.DIRECTORY_SEPARATOR) || !is_file($file)) {
            throw new ThemeInvalid('A theme asset is missing.');
        }

        return $this->urls->generate('theme_asset', ['id' => $theme->id, 'fingerprint' => $theme->fingerprint, 'path' => $path]);
    }
}
