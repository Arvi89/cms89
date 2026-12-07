<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Application;

use Cms89\Cms\Content\Contracts\ImageAsset;

interface ImageLibrary
{
    public function store(string $temporaryPath): ImageAsset;

    public function find(string $id): ?ImageAsset;
}
