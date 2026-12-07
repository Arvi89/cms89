<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Application;

use Cms89\Cms\Media\Contracts\MediaFile;
use Cms89\Cms\Media\Contracts\MediaLibrary;
use Cms89\Cms\Media\Contracts\MediaUsageLookup;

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
