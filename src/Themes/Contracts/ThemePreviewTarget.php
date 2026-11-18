<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

final readonly class ThemePreviewTarget
{
    public function __construct(public string $id, public string $label, public string $url)
    {
    }
}
