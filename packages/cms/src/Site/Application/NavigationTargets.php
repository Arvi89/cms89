<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Application;

use Cms89\Cms\Site\Contracts\NavigationTarget;

interface NavigationTargets
{
    /** @return list<NavigationTarget> */
    public function all(): array;

    public function find(string $type, string $id): ?NavigationTarget;
}
