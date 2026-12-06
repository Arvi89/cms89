<?php

declare(strict_types=1);

namespace App\Themes\Application;

interface ThemeHomepageKind
{
    /** @return 'page'|'archive'|null The published homepage's content kind, when available. */
    public function kind(): ?string;
}
