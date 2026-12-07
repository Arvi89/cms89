<?php

declare(strict_types=1);

namespace Cms89\Cms\History\Contracts;

interface RevisionSource
{
    public function name(): string;

    /** @throws RevisionContentMissing */
    public function current(string $id): RevisionDocument;

    /** Restoring changes only the draft; existing publication remains untouched.
     * @throws RevisionContentMissing
     * @throws RevisionConflict
     */
    public function restore(string $id, int $version, array $snapshot): RevisionDocument;
}
