<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Contracts;

/**
 * The AI provider, model and API keys an administrator saves in AI settings. Plugins read
 * them here and never store their own provider, model or key.
 */
interface AiSettings
{
    /** Read the saved choice and whether its key exists, without contacting any provider. */
    public function configuration(): AiConfiguration;

    /**
     * The API key for the configuration's provider, or null when none is saved.
     *
     * @throws AiSettingsChanged when the settings changed after $configuration was read
     */
    public function key(AiConfiguration $configuration): ?string;
}
