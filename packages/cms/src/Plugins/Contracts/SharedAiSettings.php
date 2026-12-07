<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

interface SharedAiSettings
{
    /** Read configuration and local credential availability without contacting any provider. */
    public function configuration(): SharedAiConfiguration;

    public function hasKey(string $provider, SharedAiConfiguration $configuration): bool;

    /** Read the key for this revision, or fail before any provider request if it is no longer current. */
    public function key(string $provider, SharedAiConfiguration $configuration): ?string;
}
