<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\UI\Twig;

use Cms89\Cms\Media\Contracts\GalleryLibrary;
use Twig\Attribute\AsTwigFunction;

/** Shared content is resolved at presentation time; stored page snapshots stay unchanged. */
final readonly class DocumentGalleries
{
    public function __construct(private GalleryLibrary $galleries)
    {
    }

    #[AsTwigFunction('document_gallery')]
    public function resolve(array $attributes): array
    {
        $id = $attributes['galleryId'] ?? null;
        if (!is_string($id) || !preg_match('/^[a-f0-9]{32}$/D', $id)) {
            return $attributes;
        }
        $gallery = $this->galleries->resolve($id);
        if (null === $gallery) {
            return $attributes;
        }

        return [
            'images' => $gallery->images, 'layout' => $gallery->layout,
            'columns' => $gallery->columns, 'lightbox' => $gallery->lightbox, 'galleryId' => $id,
        ];
    }
}
