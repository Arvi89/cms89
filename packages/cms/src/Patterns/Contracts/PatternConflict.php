<?php

declare(strict_types=1);

namespace Cms89\Cms\Patterns\Contracts;

final class PatternConflict extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('This pattern changed in another tab. Reload the latest version before saving.');
    }
}
