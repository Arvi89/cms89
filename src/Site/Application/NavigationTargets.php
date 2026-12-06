<?php

declare(strict_types=1);

namespace App\Site\Application;

use App\Site\Contracts\NavigationTarget;

interface NavigationTargets
{
    /** @return list<NavigationTarget> */
    public function all(): array;

    public function find(string $type, string $id): ?NavigationTarget;
}
