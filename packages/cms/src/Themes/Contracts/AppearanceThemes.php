<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Contracts;

/**
 * The themes an administrator sees in Appearance: every installed theme except the
 * included ones they removed, which stay installed because CMS89 ships them.
 */
interface AppearanceThemes
{
    /** @return list<Theme> */
    public function listed(): array;

    /** @return list<Theme> included themes removed from Appearance, which can be added back */
    public function removed(): array;
}
