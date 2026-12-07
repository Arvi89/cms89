<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Contracts;

interface ThemeCatalog
{
    /** @return list<Theme> */
    public function installed(): array;

    public function get(string $id): Theme;
}
