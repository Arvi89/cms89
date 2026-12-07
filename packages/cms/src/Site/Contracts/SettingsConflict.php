<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Contracts;

final class SettingsConflict extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('Site settings changed in another tab. Reload this screen before saving again.');
    }
}
