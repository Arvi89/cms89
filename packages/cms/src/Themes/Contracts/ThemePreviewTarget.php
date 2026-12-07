<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Contracts;

final readonly class ThemePreviewTarget
{
    public function __construct(public string $id, public string $label, public string $url)
    {
    }
}
