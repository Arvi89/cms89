<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

interface CurrentTheme
{
    public function get(): ThemeView;
}
