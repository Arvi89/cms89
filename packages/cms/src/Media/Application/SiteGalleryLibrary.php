<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Application;

use Cms89\Cms\Media\Contracts\GalleryConflict;
use Cms89\Cms\Media\Contracts\GalleryContents;
use Cms89\Cms\Media\Contracts\GalleryItem;
use Cms89\Cms\Media\Contracts\GalleryLibrary;
use Cms89\Cms\Media\Contracts\GalleryMissing;
use Cms89\Cms\Media\Contracts\GalleryPage;
use Cms89\Cms\Media\Contracts\MediaUsageLookup;
use Cms89\Cms\Media\Domain\Gallery;
use Cms89\Cms\Media\Domain\GalleryRepository;
use Cms89\Cms\Media\Domain\MediaRepository;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(GalleryLibrary::class)]
final readonly class SiteGalleryLibrary implements GalleryLibrary
{
    public function __construct(
        private GalleryRepository $galleries,
        private MediaRepository $media,
        private MediaUsageLookup $usage,
    ) {
    }

    public function find(string $id): ?GalleryItem
    {
        if (!preg_match('/^[a-f0-9]{32}$/D', $id)) {
            return null;
        }
        $gallery = $this->galleries->find($id);

        return null === $gallery ? null : $this->view($gallery);
    }

    public function resolve(string $id): ?GalleryContents
    {
        $gallery = preg_match('/^[a-f0-9]{32}$/D', $id) ? $this->galleries->find($id) : null;

        return null === $gallery ? null : new GalleryContents($gallery->getImages(), $gallery->getLayout(), $gallery->getColumns(), $gallery->hasLightbox());
    }

    public function list(string $search = '', int $offset = 0, int $limit = 24, string $status = 'active'): GalleryPage
    {
        if (mb_strlen($search) > 200 || $offset < 0 || $offset > 1000000 || $limit < 1 || $limit > 100
            || !in_array($status, ['active', 'archived', 'all'], true)) {
            throw new UserFacingError('Choose a valid gallery search, status and page size between 1 and 100.');
        }
        $archived = 'all' === $status ? null : 'archived' === $status;
        $items = $this->galleries->search(trim($search), $offset, $limit, $archived);
        $uses = $this->usage->forAssets(array_map(static fn (Gallery $gallery): string => 'gallery:'.$gallery->getId(), $items));

        return new GalleryPage(
            array_map(fn (Gallery $gallery): GalleryItem => $this->view($gallery, $uses), $items),
            $this->galleries->count(trim($search), $archived), $offset, $limit,
        );
    }

    public function create(
        string $name,
        array $images,
        string $layout = 'grid',
        int $columns = 3,
        bool $lightbox = true,
    ): GalleryItem {
        $images = $this->images($images);
        $gallery = new Gallery($name, $images, $layout, $columns, $lightbox);
        $this->galleries->save($gallery);

        return $this->view($gallery);
    }

    public function update(
        string $id,
        int $version,
        string $name,
        array $images,
        string $layout = 'grid',
        int $columns = 3,
        bool $lightbox = true,
    ): GalleryItem {
        $gallery = $this->existing($id, $version);
        if ($gallery->isArchived()) {
            throw new UserFacingError('Restore this gallery before changing it.');
        }
        $images = $this->images($images);
        $gallery->replace($name, $images, $layout, $columns, $lightbox);
        $this->galleries->save($gallery);

        return $this->view($gallery);
    }

    public function archive(string $id, int $version): GalleryItem
    {
        return $this->availability($id, $version, true);
    }

    public function restore(string $id, int $version): GalleryItem
    {
        return $this->availability($id, $version, false);
    }

    private function availability(string $id, int $version, bool $archived): GalleryItem
    {
        $gallery = $this->existing($id, $version);
        $gallery->setArchived($archived);
        $this->galleries->save($gallery);

        return $this->view($gallery);
    }

    private function existing(string $id, int $version): Gallery
    {
        $gallery = preg_match('/^[a-f0-9]{32}$/D', $id) ? $this->galleries->find($id) : null;
        if (null === $gallery) {
            throw new GalleryMissing();
        }
        if ($version < 1 || $gallery->getVersion() !== $version) {
            throw new GalleryConflict();
        }

        return $gallery;
    }

    private function images(array $images): array
    {
        $images = Gallery::normalizeImages($images);
        foreach ($images as $image) {
            $asset = $this->media->find(basename($image['src']));
            if (null === $asset || 'site' !== $asset->getScope() || 'image' !== $asset->getKind()) {
                throw new UserFacingError('Choose images already saved in this site’s media library.');
            }
        }

        return $images;
    }

    private function view(Gallery $gallery, ?array $uses = null): GalleryItem
    {
        $marker = 'gallery:'.$gallery->getId();
        $uses ??= $this->usage->forAssets([$marker]);

        return new GalleryItem(
            $gallery->getId(), $gallery->getName(), $gallery->getVersion(), $gallery->getImages(),
            $gallery->getLayout(), $gallery->getColumns(), $gallery->hasLightbox(), $gallery->isArchived(),
            $gallery->getCreatedAt(), $gallery->getUpdatedAt(),
            array_values(array_filter($uses, static fn ($use): bool => $use->assetId === $marker)),
        );
    }
}
