<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

/** Register with the app.plugin_ai_usage service tag to appear in AI settings. */
interface AiUsageProvider
{
    public function aiUsage(): AiUsageDefinition;
}
