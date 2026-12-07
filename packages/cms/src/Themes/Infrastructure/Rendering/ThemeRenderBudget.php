<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Infrastructure\Rendering;

use Cms89\Cms\Themes\Contracts\ThemeInvalid;

/** Internal Twig runtime; never exposed in template variables or functions. */
final class ThemeRenderBudget
{
    private int $remaining = 10000;

    public function begin(): void
    {
        $this->remaining = 10000;
    }

    public function tick(): void
    {
        if (--$this->remaining < 0) {
            throw new ThemeInvalid('The theme template exceeded its rendering work limit.');
        }
    }
}
