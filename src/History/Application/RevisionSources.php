<?php

declare(strict_types=1);

namespace App\History\Application;

use App\History\Contracts\RevisionSource;

interface RevisionSources
{
    public function get(string $type): RevisionSource;
}
