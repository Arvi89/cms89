<?php

declare(strict_types=1);

namespace App\Editor\UI\Twig;

use App\Editor\UI\Http\MediaConfiguration;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Twig\Extension\AbstractExtension;
use Twig\TwigFunction;

final class EditorAssets extends AbstractExtension
{
    public function __construct(#[Autowire('%kernel.project_dir%/public/editor')] private readonly string $directory, private readonly MediaConfiguration $media)
    {
    }

    public function getFunctions(): array
    {
        return [new TwigFunction('editor_asset_version', $this->version(...)), new TwigFunction('editor_media_config', $this->mediaConfiguration(...))];
    }

    public function mediaConfiguration(): array
    {
        return $this->media->values();
    }

    public function version(): string
    {
        return substr(hash('sha256', hash_file('sha256', $this->directory.'/editor.js').hash_file('sha256', $this->directory.'/editor.css')), 0, 12);
    }
}
