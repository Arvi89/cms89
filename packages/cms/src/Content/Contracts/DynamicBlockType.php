<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

/** A module's allowlisted settings for an atomic dynamic-content block. */
interface DynamicBlockType
{
    public function name(): string;

    public function maxInstances(): int;

    public function normalize(array $settings): array;
}
