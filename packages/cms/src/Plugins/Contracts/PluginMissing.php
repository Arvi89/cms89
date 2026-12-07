<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

final class PluginMissing extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('This plugin is not installed.');
    }
}
