<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Domain;

interface DocumentStorage
{
    public function store(string $temporaryPath): StoredDocument;

    public function find(string $blobKey): ?StoredDocument;

    /** Deletes a stored file. The caller checks that no library item still points to it. */
    public function remove(string $blobKey): void;
}
