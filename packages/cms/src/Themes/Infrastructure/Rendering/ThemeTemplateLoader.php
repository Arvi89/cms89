<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Infrastructure\Rendering;

use Symfony\Component\DependencyInjection\Attribute\Exclude;
use Twig\Loader\FilesystemLoader;

/** Immutable package fingerprints also isolate Twig's compiled template classes. */
#[Exclude]
final class ThemeTemplateLoader extends FilesystemLoader
{
    public function __construct(string $directory, private readonly string $fingerprint)
    {
        parent::__construct($directory);
    }

    public function getCacheKey(string $name): string
    {
        return $this->fingerprint.':'.parent::getCacheKey($name);
    }
}
