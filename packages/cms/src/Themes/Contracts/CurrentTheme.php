<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Contracts;

interface CurrentTheme
{
    public function get(): ThemeView;
}
