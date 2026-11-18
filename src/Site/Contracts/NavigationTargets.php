<?php

declare(strict_types=1);

namespace App\Site\Contracts;

interface NavigationTargets
{
    /** @return list<NavigationTarget> */
    public function all(): array;

    public function find(string $type, string $id): ?NavigationTarget;
}
