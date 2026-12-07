<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts;

interface MediaLibrary
{
    public function upload(
        string $temporaryPath,
        string $originalName,
        ?string $folderId = null,
        ?string $uploadKey = null,
    ): MediaItem;

    public function addVideo(string $url, ?string $name = null, ?string $folderId = null): MediaItem;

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
    ): MediaPage;

    /** @return list<MediaFolder> */
    public function folders(): array;

    public function createFolder(string $name): MediaFolder;

    public function renameFolder(string $id, string $name): MediaFolder;

    public function move(string $assetId, ?string $folderId, ?int $version = null): MediaItem;

    public function update(string $id, int $version, string $name, string $alt = '', string $caption = ''): MediaItem;

    public function archive(string $id, int $version): MediaItem;

    public function restore(string $id, int $version): MediaItem;

    /** @param array<array-key, mixed> $items Each item contains a media id and expected version
     * @return list<MediaItem>
     */
    public function batch(array $items, string $action, ?string $folderId = null): array;

    public function find(string $id): ?MediaItem;

    public function binary(string $id): ?MediaFile;

    public function importLegacy(): int;
}
