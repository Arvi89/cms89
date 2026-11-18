<?php

declare(strict_types=1);

namespace App\Patterns\Infrastructure\Media;

use App\Media\Contracts\MediaUsageProvider;
use App\Media\Contracts\MediaUse;
use Doctrine\DBAL\ArrayParameterType;
use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Query\QueryBuilder;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.media_usage_provider')]
final readonly class PatternMediaUsageProvider implements MediaUsageProvider
{
    public function __construct(private Connection $connection)
    {
    }

    public function all(): array
    {
        return $this->uses($this->query());
    }

    public function forAssets(array $ids): array
    {
        return [] === $ids ? [] : $this->uses($this->query()->where('r.asset_id IN (:ids)')->setParameter('ids', $ids, ArrayParameterType::STRING));
    }

    public function forContent(string $type, string $id): array
    {
        return 'pattern' === $type ? $this->uses($this->query()->where('r.pattern_id = :id')->setParameter('id', $id)) : [];
    }

    public function isPublished(string $assetId): bool
    {
        return false;
    }

    private function query(): QueryBuilder
    {
        return $this->connection->createQueryBuilder()->select('r.asset_id', 'r.pattern_id', 'p.name')->from('pattern_media_references', 'r')->innerJoin('r', 'content_patterns', 'p', 'p.id = r.pattern_id')->orderBy('r.pattern_id');
    }

    /** @return list<MediaUse> */
    private function uses(QueryBuilder $q): array
    {
        return array_map(static fn (array $r): MediaUse => new MediaUse($r['asset_id'], 'pattern', $r['pattern_id'], $r['name'], true, false), $q->executeQuery()->fetchAllAssociative());
    }
}
