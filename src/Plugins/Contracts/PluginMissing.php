<?php

declare(strict_types=1);

namespace App\Plugins\Contracts;

final class PluginMissing extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('This plugin is not installed.');
    }
}
