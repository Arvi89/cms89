<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

/** Optional readiness checks keep incomplete integrations from being enabled. */
interface PluginActivationCheck extends PluginProvider
{
    public function enableProblem(array $settings): ?string;
}
