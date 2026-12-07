<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Domain;

interface GalleryRepository
{
    public function find(string $id): ?Gallery;

    public function save(Gallery $gallery): void;

    /** @return list<Gallery> */
    public function search(string $search, int $offset, int $limit, ?bool $archived): array;

    public function count(string $search, ?bool $archived): int;

    /**
     * Gallery image membership only, without hydrating entities.
     *
     * @param list<string>|null $assetIds
     *
     * @return list<array{id: string, name: string, images: array}>
     */
    public function memberships(?array $assetIds = null): array;
}
