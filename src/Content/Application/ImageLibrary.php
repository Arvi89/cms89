<?php

declare(strict_types=1);

namespace App\Content\Application;

use App\Content\Contracts\ImageAsset;

interface ImageLibrary
{
    public function store(string $temporaryPath): ImageAsset;

    public function find(string $id): ?ImageAsset;
}
