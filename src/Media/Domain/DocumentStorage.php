<?php

declare(strict_types=1);

namespace App\Media\Domain;

interface DocumentStorage
{
    public function store(string $temporaryPath): StoredDocument;

    public function find(string $blobKey): ?StoredDocument;
}
