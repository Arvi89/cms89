<?php

declare(strict_types=1);

namespace App\Media\Contracts;

interface ImageVariants
{
    public const WIDTHS = [320, 640, 1280];

    /** Source must come from MediaLibrary; access is checked by the caller on every request. */
    public function get(MediaFile $source, int $width): MediaFile;
}
