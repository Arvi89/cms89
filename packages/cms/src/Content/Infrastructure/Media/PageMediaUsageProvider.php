<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Infrastructure\Media;

use Cms89\Cms\Media\Contracts\MediaUsageProvider;
use Cms89\Cms\Media\Contracts\MediaUse;
use Doctrine\DBAL\ArrayParameterType;
use Doctrine\DBAL\Connection;
use Doctrine\DBAL\ParameterType;
use Doctrine\DBAL\Query\QueryBuilder;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.media_usage_provider')]
final readonly class PageMediaUsageProvider implements MediaUsageProvider
{
    public function __construct(private Connection $connection)
    {
    }

    public function all(): array
    {
        return $this->uses($this->query());
    }

    public function forAssets(array $assetIds): array
    {
        if ([] === $assetIds) {
            return [];
        }

        return $this->uses($this->query()->where('r.asset_id IN (:assets)')->setParameter('assets', $assetIds, ArrayParameterType::STRING));
    }

    public function forContent(string $type, string $id): array
    {
        if ('page' !== $type) {
            return [];
        }

        return $this->uses($this->query()->where('r.page_id = :page')->setParameter('page', $id));
    }

    public function isPublished(string $assetId): bool
    {
        return false !== $this->connection->createQueryBuilder()
            ->select('1')->from('content_media_references', 'r')
            ->where('r.asset_id = :asset')->andWhere('r.published = :published')
            ->setParameter('asset', $assetId)->setParameter('published', true, ParameterType::BOOLEAN)->setMaxResults(1)->executeQuery()->fetchOne();
    }

    private function query(): QueryBuilder
    {
        return $this->connection->createQueryBuilder()
            ->select('r.asset_id', 'r.page_id', 'r.draft', 'r.published', 'p.title')
            ->from('content_media_references', 'r')->innerJoin('r', 'content_pages', 'p', 'p.id = r.page_id')
            ->orderBy('r.page_id')->addOrderBy('r.asset_id');
    }

    /** @return list<MediaUse> */
    private function uses(QueryBuilder $query): array
    {
        return array_map(static fn (array $row): MediaUse => new MediaUse(
            $row['asset_id'], 'page', $row['page_id'], $row['title'], (bool) $row['draft'], (bool) $row['published'],
        ), $query->executeQuery()->fetchAllAssociative());
    }
}
