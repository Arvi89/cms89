<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts;

interface ImageVariants
{
    public const WIDTHS = [320, 640, 1280];

    /** Source must come from MediaLibrary; access is checked by the caller on every request. */
    public function get(MediaFile $source, int $width): MediaFile;

    /** Deletes the generated sizes of a media item that left the library. */
    public function forget(string $id): void;
}
