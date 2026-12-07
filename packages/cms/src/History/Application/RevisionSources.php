<?php

declare(strict_types=1);

namespace Cms89\Cms\History\Application;

use Cms89\Cms\History\Contracts\RevisionSource;

interface RevisionSources
{
    public function get(string $type): RevisionSource;
}
