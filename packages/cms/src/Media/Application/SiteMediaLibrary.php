<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Application;

use Cms89\Cms\Media\Contracts\ExternalVideo;
use Cms89\Cms\Media\Contracts\ImageVariants;
use Cms89\Cms\Media\Contracts\MediaConflict;
use Cms89\Cms\Media\Contracts\MediaFile;
use Cms89\Cms\Media\Contracts\MediaFolder;
use Cms89\Cms\Media\Contracts\MediaItem;
use Cms89\Cms\Media\Contracts\MediaLibrary;
use Cms89\Cms\Media\Contracts\MediaMissing;
use Cms89\Cms\Media\Contracts\MediaPage;
use Cms89\Cms\Media\Contracts\MediaSearch;
use Cms89\Cms\Media\Contracts\MediaUsageLookup;
use Cms89\Cms\Media\Contracts\MediaUse;
use Cms89\Cms\Media\Domain\Asset;
use Cms89\Cms\Media\Domain\DocumentStorage;
use Cms89\Cms\Media\Domain\Folder;
use Cms89\Cms\Media\Domain\ImageStorage;
use Cms89\Cms\Media\Domain\MediaRepository;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\Autowire;

#[AsAlias(MediaLibrary::class)]
#[AsAlias(MediaSearch::class)]
final readonly class SiteMediaLibrary implements MediaLibrary, MediaSearch
{
    public function __construct(
        private MediaRepository $repository,
        private ImageStorage $storage,
        private MediaUsageLookup $usage,
        private DocumentStorage $documents,
        // Lazy: variants are only needed when deleting, so reading media never builds the image pipeline.
        #[Autowire(lazy: true)]
        private ?ImageVariants $variants = null,
    ) {
    }

    public function upload(
        string $temporaryPath,
        string $originalName,
        ?string $folderId = null,
        ?string $uploadKey = null,
    ): MediaItem {
        $this->requireFolder($folderId);
        if (null !== $uploadKey && !preg_match('/^[a-f0-9]{32}$/D', $uploadKey)) {
            throw new UserFacingError('Choose a valid upload retry key.');
        }
        $name = Asset::normalizeName($originalName);
        $mime = is_file($temporaryPath) ? (new \finfo(FILEINFO_MIME_TYPE))->file($temporaryPath) : false;
        if ('application/pdf' === $mime || 'pdf' === strtolower(pathinfo($name, PATHINFO_EXTENSION))) {
            $file = $this->documents->store($temporaryPath);
            $width = $height = 0;
        } elseif (in_array($mime, ['image/jpeg', 'image/png', 'image/webp'], true)) {
            $file = $this->storage->store($temporaryPath);
            $width = $file->width;
            $height = $file->height;
        } else {
            throw new UserFacingError('Choose a JPEG, PNG, WebP image or a PDF document.');
        }
        $extension = pathinfo($file->blobKey, PATHINFO_EXTENSION);
        $id = (null === $uploadKey ? bin2hex(random_bytes(32)) : hash('sha256', 'upload:'.$uploadKey)).'.'.$extension;
        $asset = new Asset($id, $file->blobKey, $name, $file->mimeType, $width, $height, $file->bytes, $folderId);
        if (null === $uploadKey) {
            $this->repository->save($asset);
        } elseif (!$this->repository->addIfAbsent($asset)) {
            $asset = $this->repository->find($id) ?? throw new \RuntimeException('The uploaded file could not be loaded.');
            if ($asset->getBlobKey() !== $file->blobKey) {
                throw new UserFacingError('This upload key was already used for another file. Start a new upload instead of retrying it.');
            }
        }

        return $this->view($asset, $this->usage->forAssets([$asset->getId()]));
    }

    public function addVideo(string $url, ?string $name = null, ?string $folderId = null): MediaItem
    {
        $this->requireFolder($folderId);
        $video = ExternalVideo::fromUrl($url);
        $id = $video->id();
        $name = null === $name || '' === trim($name)
            ? ('youtube' === $video->provider ? 'YouTube' : 'Vimeo').' video '.basename(parse_url($video->embedUrl, PHP_URL_PATH))
            : Asset::normalizeName($name);
        $asset = new Asset($id, null, $name, 'video/'.$video->provider, 0, 0, 0, $folderId, sourceUrl: $video->sourceUrl);
        if (!$this->repository->addIfAbsent($asset)) {
            $asset = $this->repository->find($id) ?? throw new \RuntimeException('The saved video could not be loaded.');
        }

        return $this->view($asset, $this->usage->forAssets([$id]));
    }

    public function matchingFiles(string $query, int $limit): array
    {
        $query = trim($query);
        if ('' === $query || mb_strlen($query) > 200 || $limit < 1 || $limit > 100) {
            return [];
        }

        return array_map(static fn (Asset $asset): array => [
            'id' => $asset->getId(),
            'name' => $asset->getDisplayName(),
            'kind' => $asset->getKind(),
        ], $this->repository->search(null, $query, 0, $limit));
    }

    public function list(
        ?string $folderId = null,
        string $search = '',
        int $offset = 0,
        int $limit = 24,
        ?string $contentType = null,
        ?string $contentId = null,
        ?string $kind = null,
        string $sort = 'newest',
        string $usage = 'all',
        string $status = 'active',
        ?string $focus = null,
    ): MediaPage {
        if (!in_array($sort, ['newest', 'oldest', 'name', 'size'], true)
            || !in_array($usage, ['all', 'unused', 'live'], true) || !in_array($status, ['active', 'archived', 'all'], true)) {
            throw new UserFacingError('Choose a valid media sort, usage filter, and status.');
        }
        if (!in_array($kind, [null, 'image', 'document', 'video'], true)) {
            throw new UserFacingError('Choose images, videos, documents, or all media.');
        }
        if ('unsorted' !== $folderId) {
            $this->requireFolder($folderId);
        }
        if ($offset < 0 || $limit < 1 || $limit > 100 || mb_strlen($search) > 200) {
            throw new UserFacingError('Choose a valid search and page size between 1 and 100.');
        }
        if ((null === $contentType) !== (null === $contentId)) {
            throw new UserFacingError('Choose both a content type and identifier.');
        }
        if (null !== $contentType && (!preg_match('/^[a-z][a-z0-9_-]{0,49}$/D', $contentType) || !preg_match('/^[a-f0-9]{32}$/D', $contentId))) {
            throw new UserFacingError('Invalid content filter.');
        }
        $ids = null;
        if (null !== $contentType) {
            $ids = array_values(array_unique(array_map(
                static fn (MediaUse $use): string => $use->assetId,
                $this->usage->forContent($contentType, $contentId),
            )));
        }
        $excluded = [];
        if ('all' !== $usage) {
            $used = [];
            foreach ($this->usage->all() as $use) {
                if (preg_match('/^[a-f0-9]{64}\\.(jpg|png|webp|pdf|vid)$/D', $use->assetId) && ('unused' === $usage || $use->published)) {
                    $used[$use->assetId] = true;
                }
            }
            if ('unused' === $usage) {
                $excluded = array_keys($used);
            } else {
                $ids = null === $ids ? array_keys($used) : array_values(array_intersect($ids, array_keys($used)));
            }
        }
        $archived = 'all' === $status ? null : 'archived' === $status;
        $search = trim($search);
        if (null !== $focus) {
            $position = $this->repository->position($focus, $folderId, $search, $ids, $kind, $sort, $archived, $excluded);
            if (null !== $position) {
                $offset = intdiv($position, $limit) * $limit;
            }
        }
        $assets = $this->repository->search($folderId, $search, $offset, $limit, $ids, $kind, $sort, $archived, $excluded);
        $uses = $this->usage->forAssets(array_map(static fn (Asset $asset): string => $asset->getId(), $assets));

        return new MediaPage(
            array_map(fn (Asset $asset): MediaItem => $this->view($asset, $uses), $assets),
            $this->repository->count($folderId, $search, $ids, $kind, $archived, $excluded),
            $offset,
            $limit,
        );
    }

    public function folders(): array
    {
        $counts = $this->repository->folderCounts();
        $archivedCounts = $this->repository->folderCounts(true);

        return array_map(fn (Folder $folder): MediaFolder => $this->folderView($folder, $counts[$folder->getId()] ?? 0, $archivedCounts[$folder->getId()] ?? 0), $this->repository->folders());
    }

    public function createFolder(string $name): MediaFolder
    {
        $folder = new Folder(bin2hex(random_bytes(16)), $name);
        $this->repository->saveFolder($folder);

        return $this->folderView($folder);
    }

    public function renameFolder(string $id, string $name): MediaFolder
    {
        $folder = $this->repository->folder($id);
        if (null === $folder) {
            throw new UserFacingError('This collection is no longer available.');
        }
        $folder->rename($name);
        $this->repository->saveFolder($folder);

        return $this->folderView($folder);
    }

    public function deleteFolder(string $id): void
    {
        $folder = $this->repository->folder($id);
        if (null === $folder || 'site' !== $folder->getScope()) {
            throw new UserFacingError('This collection is no longer available.');
        }
        $this->repository->removeFolder($folder);
    }

    public function move(string $assetId, ?string $folderId, ?int $version = null): MediaItem
    {
        $this->requireFolder($folderId);
        $asset = $this->repository->find($assetId);
        if (null === $asset) {
            throw new MediaMissing();
        }
        if (null !== $version && $asset->getVersion() !== $version) {
            throw new MediaConflict();
        }
        $asset->move($folderId);
        $this->repository->save($asset);

        return $this->view($asset, $this->usage->forAssets([$asset->getId()]));
    }

    public function update(string $id, int $version, string $name, string $alt = '', string $caption = ''): MediaItem
    {
        $asset = $this->versioned($id, $version);
        if ($asset->isArchived()) {
            throw new UserFacingError('Restore this media item before changing its library details.');
        }
        $asset->update($name, $alt, $caption);
        $this->repository->save($asset);

        return $this->view($asset, $this->usage->forAssets([$id]));
    }

    public function archive(string $id, int $version): MediaItem
    {
        return $this->availability($id, $version, true);
    }

    public function restore(string $id, int $version): MediaItem
    {
        return $this->availability($id, $version, false);
    }

    public function delete(string $id, int $version): void
    {
        $asset = $this->repository->transactional(function () use ($id, $version): Asset {
            $asset = $this->versioned($id, $version);
            $this->requireUnused([$asset]);
            $this->repository->remove($asset);

            return $asset;
        });
        $this->discardFiles([$asset]);
    }

    private function availability(string $id, int $version, bool $archived): MediaItem
    {
        $asset = $this->versioned($id, $version);
        $asset->setArchived($archived);
        $this->repository->save($asset);

        return $this->view($asset, $this->usage->forAssets([$id]));
    }

    public function batch(array $items, string $action, ?string $folderId = null): array
    {
        if (!in_array($action, ['move', 'archive', 'restore', 'delete'], true) || !array_is_list($items) || count($items) < 1 || count($items) > 60) {
            throw new UserFacingError('Choose 1 to 60 media items and a valid action.');
        }
        if ('move' === $action) {
            $this->requireFolder($folderId);
        } elseif (null !== $folderId) {
            throw new UserFacingError('A collection is only needed when moving media.');
        }

        if ('delete' === $action) {
            $deleted = $this->repository->transactional(function () use ($items): array {
                $assets = $this->batchAssets($items);
                $this->requireUnused(array_values($assets));
                foreach ($assets as $asset) {
                    $this->repository->remove($asset);
                }

                return array_values($assets);
            });
            $this->discardFiles($deleted);

            return [];
        }

        return $this->repository->transactional(function () use ($items, $action, $folderId): array {
            $assets = $this->batchAssets($items);
            foreach ($assets as $asset) {
                if ('move' === $action) {
                    $asset->move($folderId);
                } else {
                    $asset->setArchived('archive' === $action);
                }
                $this->repository->save($asset);
            }
            $uses = $this->usage->forAssets(array_keys($assets));

            return array_values(array_map(fn (Asset $asset): MediaItem => $this->view($asset, $uses), $assets));
        });
    }

    /**
     * @param array<array-key, mixed> $items
     *
     * @return array<string, Asset>
     */
    private function batchAssets(array $items): array
    {
        $assets = [];
        foreach ($items as $item) {
            if (!is_array($item) || array_diff(array_keys($item), ['id', 'version'])
                || !is_string($item['id'] ?? null) || !is_int($item['version'] ?? null) || isset($assets[$item['id']])) {
                throw new UserFacingError('Choose each media item once with its current version.');
            }
            $assets[$item['id']] = $this->versioned($item['id'], $item['version']);
        }

        return $assets;
    }

    /** @param list<Asset> $assets */
    private function requireUnused(array $assets): void
    {
        $uses = $this->usage->forAssets(array_map(static fn (Asset $asset): string => $asset->getId(), $assets));
        if ([] === $uses) {
            return;
        }
        if (1 === count($assets)) {
            $places = count(array_unique(array_map(static fn (MediaUse $use): string => $use->type.':'.$use->id, $uses)));

            throw new UserFacingError(sprintf('This item is still used in %d %s. Remove it from %s first, or archive it instead.', $places, 1 === $places ? 'place' : 'places', 1 === $places ? 'there' : 'them'));
        }
        $used = count(array_unique(array_map(static fn (MediaUse $use): string => $use->assetId, $uses)));

        throw new UserFacingError(sprintf('%d of the selected files %s still used, so nothing was deleted. Filter by Usage: Unused to find files you can delete, or archive them instead.', $used, 1 === $used ? 'is' : 'are'));
    }

    /**
     * Runs after the records are gone, so a failure can only leave an unreachable file behind.
     *
     * @param list<Asset> $assets
     */
    private function discardFiles(array $assets): void
    {
        foreach ($assets as $asset) {
            $this->variants?->forget($asset->getId());
            $blob = $asset->getBlobKey();
            // Keep a file another item shares, or that older content still links by its storage name.
            if (null === $blob || $this->repository->hasBlob($blob) || [] !== $this->usage->forAssets([$blob])) {
                continue;
            }
            if ('document' === $asset->getKind()) {
                $this->documents->remove($blob);
            } else {
                $this->storage->remove($blob);
            }
        }
    }

    private function versioned(string $id, int $version): Asset
    {
        $asset = $this->repository->find($id);
        if (null === $asset) {
            throw new MediaMissing();
        }
        if ($version < 1 || $asset->getVersion() !== $version) {
            throw new MediaConflict();
        }

        return $asset;
    }

    public function find(string $id): ?MediaItem
    {
        $asset = $this->repository->find($id);

        return null === $asset ? null : $this->view($asset, $this->usage->forAssets([$asset->getId()]));
    }

    public function binary(string $id): ?MediaFile
    {
        if (!preg_match('/^[a-f0-9]{64}\.(jpg|png|webp|pdf)$/D', $id)) {
            return null;
        }
        $asset = $this->repository->find($id);
        if (str_ends_with($id, '.pdf')) {
            if (null === $asset || null === $asset->getBlobKey()) {
                return null;
            }
            $file = $this->documents->find($asset->getBlobKey());

            return null === $file ? null : new MediaFile($id, $file->path, $file->mimeType, 0, 0, $asset->getName(), $file->bytes);
        }
        // Existing page URLs remain valid before the metadata import runs.
        $file = $this->storage->find($asset?->getBlobKey() ?? $id);

        return null === $file ? null : new MediaFile($id, $file->path, $file->mimeType, $file->width, $file->height, $asset?->getName(), $file->bytes);
    }

    public function importLegacy(): int
    {
        $imported = 0;
        $referenced = [];
        foreach ($this->usage->all() as $use) {
            $referenced[$use->assetId] = true;
        }
        foreach ($this->storage->existing() as $file) {
            if (null !== $this->repository->find($file->blobKey)
                || ($this->repository->hasBlob($file->blobKey) && !isset($referenced[$file->blobKey]))) {
                continue;
            }
            $name = 'Imported image '.substr($file->blobKey, 0, 8).'.'.pathinfo($file->blobKey, PATHINFO_EXTENSION);
            $asset = new Asset($file->blobKey, $file->blobKey, $name, $file->mimeType, $file->width, $file->height, $file->bytes, createdAt: $file->createdAt);
            if ($this->repository->addIfAbsent($asset)) {
                ++$imported;
            }
        }

        return $imported;
    }

    private function requireFolder(?string $folderId): void
    {
        if (null === $folderId) {
            return;
        }
        $folder = $this->repository->folder($folderId);
        if (null === $folder || 'site' !== $folder->getScope()) {
            throw new UserFacingError('This collection is no longer available.');
        }
    }

    /** @param list<MediaUse> $uses */
    private function view(Asset $asset, array $uses): MediaItem
    {
        $video = null === $asset->getSourceUrl() ? null : ExternalVideo::fromUrl($asset->getSourceUrl());

        return new MediaItem(
            $asset->getId(), $asset->getDisplayName(), $asset->getFolderId(), $asset->getMimeType(),
            $asset->getWidth(), $asset->getHeight(), $asset->getBytes(), $asset->getCreatedAt(),
            array_values(array_filter($uses, static fn (MediaUse $use): bool => $use->assetId === $asset->getId())),
            $asset->getScope(), $asset->getKind(), $video?->sourceUrl, $video?->provider, $video?->embedUrl,
            $asset->getName(), $asset->getTitle(), $asset->getAlt(), $asset->getCaption(),
            $asset->getVersion(), $asset->isArchived(), $asset->getUpdatedAt(),
        );
    }

    private function folderView(Folder $folder, ?int $count = null, ?int $archivedCount = null): MediaFolder
    {
        return new MediaFolder($folder->getId(), $folder->getName(), $count ?? $this->repository->count($folder->getId()), $folder->getScope(), $archivedCount ?? $this->repository->count($folder->getId(), archived: true));
    }
}
