<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Media;

use Cms89\Cms\Media\Contracts\MediaUsageProvider;
use Cms89\Cms\Media\Contracts\MediaUse;
use Doctrine\DBAL\ArrayParameterType;
use Doctrine\DBAL\Connection;
use Doctrine\DBAL\ParameterType;
use Doctrine\DBAL\Query\QueryBuilder;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.media_usage_provider')]
final readonly class PostMediaUsageProvider implements MediaUsageProvider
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
        if ('post' !== $type) {
            return [];
        }

        return $this->uses($this->query()->where('r.post_id = :post')->setParameter('post', $id));
    }

    public function isPublished(string $assetId): bool
    {
        return false !== $this->connection->createQueryBuilder()
            ->select('1')->from('blog_media_references', 'r')
            ->where('r.asset_id = :asset')->andWhere('r.published = :published')
            ->setParameter('asset', $assetId)->setParameter('published', true, ParameterType::BOOLEAN)->setMaxResults(1)->executeQuery()->fetchOne();
    }

    private function query(): QueryBuilder
    {
        return $this->connection->createQueryBuilder()
            ->select('r.asset_id', 'r.post_id', 'r.draft', 'r.published', 'p.title')
            ->from('blog_media_references', 'r')->innerJoin('r', 'blog_posts', 'p', 'p.id = r.post_id')
            ->orderBy('r.post_id')->addOrderBy('r.asset_id');
    }

    /** @return list<MediaUse> */
    private function uses(QueryBuilder $query): array
    {
        return array_map(static fn (array $row): MediaUse => new MediaUse(
            $row['asset_id'], 'post', $row['post_id'], $row['title'], (bool) $row['draft'], (bool) $row['published'],
        ), $query->executeQuery()->fetchAllAssociative());
    }
}
