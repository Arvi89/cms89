<?php

declare(strict_types=1);

namespace App\History\Contracts;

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
