<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Contracts;

final class ThemeConflict extends \RuntimeException
{
    public function __construct(string $message = 'Appearance changed in another tab. Reload before trying again.')
    {
        parent::__construct($message);
    }
}
