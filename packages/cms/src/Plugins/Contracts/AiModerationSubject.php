<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

interface AiModerationSubject
{
    public function pluginId(): string;

    public function reviewRoute(): string;

    /**
     * Return a fresh snapshot of the pending submission and only the fields intended for publication.
     *
     * @phpstan-impure
     */
    public function pending(string $id): ?AiModerationSubmission;
}
