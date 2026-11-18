<?php

declare(strict_types=1);

namespace App\Media\Application;

use App\Media\Contracts\MediaFile;
use App\Media\Contracts\MediaLibrary;
use App\Media\Contracts\MediaUsageLookup;

/** A file follows the same draft/public visibility as its referring content. */
final readonly class ReadMediaFile
{
    public function __construct(private MediaLibrary $media, private MediaUsageLookup $usage)
    {
    }

    public function __invoke(string $id, bool $editor): ?MediaFile
    {
        if (!$editor && !$this->usage->isPublished($id)) {
            return null;
        }
        $file = $this->media->binary($id);

        return 'application/pdf' === $file?->mimeType ? $file : null;
    }
}
