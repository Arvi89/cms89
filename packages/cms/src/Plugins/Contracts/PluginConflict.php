<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

final class PluginConflict extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('Plugin settings changed in another request. Reload before trying again.');
    }
}
