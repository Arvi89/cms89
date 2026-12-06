<?php

declare(strict_types=1);

namespace App\Editor\UI\Twig;

use App\Editor\UI\Http\MediaConfiguration;
use Twig\Extension\AbstractExtension;
use Twig\TwigFunction;

final class EditorAssets extends AbstractExtension
{
    public function __construct(private readonly MediaConfiguration $media)
    {
    }

    public function getFunctions(): array
    {
        return [new TwigFunction('editor_media_config', $this->mediaConfiguration(...))];
    }

    /** @return array<string, mixed> */
    public function mediaConfiguration(): array
    {
        return $this->media->values();
    }
}
