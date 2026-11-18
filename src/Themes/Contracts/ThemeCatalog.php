<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

interface ThemeCatalog
{
    /** @return list<Theme> */
    public function installed(): array;

    public function get(string $id): Theme;
}
