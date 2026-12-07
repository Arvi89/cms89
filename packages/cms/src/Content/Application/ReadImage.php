<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Application;

use Cms89\Cms\Content\Contracts\ImageAsset;
use Cms89\Cms\Media\Contracts\MediaUsageLookup;

final readonly class ReadImage
{
    public function __construct(private ImageLibrary $images, private MediaUsageLookup $usage)
    {
    }

    public function __invoke(string $id, bool $administrator): ?ImageAsset
    {
        $asset = $this->images->find($id);
        if (null === $asset || $administrator) {
            return $asset;
        }

        return $this->usage->isPublished($id) ? $asset : null;
    }
}
