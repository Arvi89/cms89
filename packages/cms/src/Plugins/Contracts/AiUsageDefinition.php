<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

final readonly class AiUsageDefinition
{
    /** @param array<string, string> $routeParameters */
    public function __construct(
        public string $pluginId,
        public string $description,
        public ?string $settingsRoute = null,
        public array $routeParameters = [],
    ) {
    }
}
