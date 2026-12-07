<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

use Cms89\Cms\Ai\Contracts\AiConfiguration;

/** Gives a moderator an AI opinion on a pending submission. AI comment moderation provides it. */
interface AiModerationAdvisor
{
    /**
     * @throws \RuntimeException when the provider cannot give advice with this configuration
     */
    public function assess(AiConfiguration $configuration, AiModerationSubmission $submission): AiModerationAdvice;
}
