<?php

declare(strict_types=1);

namespace App\Plugins\Contracts;

final class SharedAiSettingsChanged extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('Shared AI settings are changing. Reload this page and try again.');
    }
}
