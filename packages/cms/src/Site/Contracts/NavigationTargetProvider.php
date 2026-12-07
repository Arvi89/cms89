<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Contracts;

interface NavigationTargetProvider
{
    public function type(): string;

    /** @return list<NavigationTarget> */
    public function all(): array;

    public function find(string $id): ?NavigationTarget;
}
