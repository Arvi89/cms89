<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Domain;

interface DocumentStorage
{
    public function store(string $temporaryPath): StoredDocument;

    public function find(string $blobKey): ?StoredDocument;
}
