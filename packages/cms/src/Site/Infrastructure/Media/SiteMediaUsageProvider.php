<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Infrastructure\Media;

use Cms89\Cms\Media\Contracts\MediaUsageProvider;
use Cms89\Cms\Media\Contracts\MediaUse;
use Cms89\Cms\Site\Contracts\SiteIdentity;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

/** The singleton identity is live; replacing it revokes only its old references. */
#[AutoconfigureTag('app.media_usage_provider')]
final readonly class SiteMediaUsageProvider implements MediaUsageProvider
{
    public function __construct(private Connection $connection)
    {
    }

    public function all(): array
    {
        $stored = $this->connection->fetchOne('SELECT identity FROM site_settings WHERE id = ?', ['site']);
        if (false === $stored) {
            return [];
        }
        $identity = json_decode($stored, true, flags: JSON_THROW_ON_ERROR);

        return array_map(
            static fn (string $id): MediaUse => new MediaUse($id, 'site', 'site', 'Site identity', false, true),
            SiteIdentity::imageIds($identity),
        );
    }

    public function forAssets(array $assetIds): array
    {
        return [] === $assetIds ? [] : array_values(array_filter($this->all(), static fn (MediaUse $use): bool => in_array($use->assetId, $assetIds, true)));
    }

    public function forContent(string $type, string $id): array
    {
        return 'site' === $type && 'site' === $id ? $this->all() : [];
    }

    public function isPublished(string $assetId): bool
    {
        return [] !== $this->forAssets([$assetId]);
    }
}
