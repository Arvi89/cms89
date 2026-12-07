<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

interface PluginListContext
{
    /** @return array{plugins?: array<string, string>} Parameters to carry through plugin settings routes. */
    public function parameters(): array;
}
