<?php

declare(strict_types=1);

namespace Cms89\Cms\Media\Contracts;

interface MediaUsageLookup
{
    /** @return list<MediaUse> */
    public function all(): array;

    /** @param list<string> $assetIds
     * @return list<MediaUse>
     */
    public function forAssets(array $assetIds): array;

    /** @return list<MediaUse> */
    public function forContent(string $type, string $id): array;

    public function isPublished(string $assetId): bool;
}
