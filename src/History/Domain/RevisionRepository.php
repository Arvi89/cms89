<?php

declare(strict_types=1);

namespace App\History\Domain;

interface RevisionRepository
{
    /** @return list<Revision> */
    public function forContent(string $type, string $id): array;

    public function find(string $type, string $id, string $revisionId): ?Revision;
}
