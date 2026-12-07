<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Domain;

interface ImageStorage
{
    public function store(string $temporaryPath): StoredImage;

    public function find(string $blobKey): ?StoredImage;

    /** @return iterable<StoredImage> */
    public function existing(): iterable;
}
