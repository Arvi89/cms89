<?php

declare(strict_types=1);

namespace App\Content\Application;

use App\Content\Contracts\ImageAsset;
use App\Content\Contracts\ImageLibrary;
use App\Media\Contracts\MediaUsageLookup;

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
