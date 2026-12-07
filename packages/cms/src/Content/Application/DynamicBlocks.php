<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Application;

use Cms89\Cms\Content\Contracts\BlockPresentation;

interface DynamicBlocks
{
    public function normalize(string $name, array $settings): array;

    public function maxInstances(string $name): int;

    public function validateInstances(array $instances): void;

    public function hasPagination(array $document): bool;

    public function present(string $name, array $settings, array $context): ?BlockPresentation;
}
