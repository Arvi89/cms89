<?php

declare(strict_types=1);

namespace App\Media\Domain;

interface ImageStorage
{
    public function store(string $temporaryPath): StoredImage;

    public function find(string $blobKey): ?StoredImage;

    /** @return iterable<StoredImage> */
    public function existing(): iterable;
}
