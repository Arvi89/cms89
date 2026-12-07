<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

/** Private, server-side storage scoped to a plugin and the current environment. */
interface PluginSecrets
{
    public function has(string $pluginId, string $name): bool;

    public function get(string $pluginId, string $name): ?string;

    /** Pass null to remove a secret. */
    public function set(string $pluginId, string $name, #[\SensitiveParameter] ?string $value): void;
}
