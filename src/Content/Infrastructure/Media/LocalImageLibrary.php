<?php

declare(strict_types=1);

namespace App\Content\Infrastructure\Media;

use App\Content\Application\ImageLibrary;
use App\Content\Contracts\ImageAsset;
use App\Media\Contracts\MediaLibrary;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

/** Compatibility boundary for existing content image references. */
#[AsAlias(ImageLibrary::class)]
final readonly class LocalImageLibrary implements ImageLibrary
{
    public function __construct(private MediaLibrary $media)
    {
    }

    public function store(string $temporaryPath): ImageAsset
    {
        $item = $this->media->upload($temporaryPath, 'Uploaded image');

        return $this->find($item->id) ?? throw new \RuntimeException('Stored image is unavailable.');
    }

    public function find(string $id): ?ImageAsset
    {
        $file = $this->media->binary($id);

        return null === $file || !in_array($file->mimeType, ['image/jpeg', 'image/png', 'image/webp'], true) ? null : new ImageAsset($file->id, $file->path, $file->mimeType, $file->width, $file->height);
    }
}
