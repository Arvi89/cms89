<?php

declare(strict_types=1);

namespace Cms89\Cms\History\Contracts;

interface RevisionRecorder
{
    public function capture(
        string $type,
        string $id,
        int $version,
        array $snapshot,
        ?string $actorId = null,
        string $status = 'draft',
    ): void;
}
