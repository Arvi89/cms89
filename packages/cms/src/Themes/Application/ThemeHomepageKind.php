<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Application;

interface ThemeHomepageKind
{
    /** @return 'page'|'archive'|null The published homepage's content kind, when available. */
    public function kind(): ?string;
}
