<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Infrastructure\Media;

use Cms89\Cms\Media\Contracts\MediaUsageProvider;
use Cms89\Cms\Media\Contracts\MediaUse;
use Cms89\Cms\Themes\Contracts\ThemeCatalog;
use Cms89\Cms\Themes\Contracts\ThemeInvalid;
use Cms89\Cms\Themes\Contracts\ThemeMissing;
use Doctrine\DBAL\ArrayParameterType;
use Doctrine\DBAL\Connection;
use Doctrine\DBAL\ParameterType;
use Doctrine\DBAL\Query\QueryBuilder;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.media_usage_provider')]
final readonly class ThemeAreaMediaUsageProvider implements MediaUsageProvider
{
    public function __construct(private Connection $connection, private ThemeCatalog $catalog)
    {
    }

    public function all(): array
    {
        return $this->uses($this->query());
    }

    public function forAssets(array $assetIds): array
    {
        return [] === $assetIds ? [] : $this->uses($this->query()->where('r.asset_id IN (:assets)')->setParameter('assets', $assetIds, ArrayParameterType::STRING));
    }

    public function forContent(string $type, string $id): array
    {
        return 'theme' === $type ? $this->uses($this->query()->where('r.theme_id = :theme')->setParameter('theme', $id)) : [];
    }

    public function isPublished(string $assetId): bool
    {
        return false !== $this->connection->createQueryBuilder()
            ->select('1')->from('theme_area_media_references', 'r')
            ->where('r.asset_id = :asset')->andWhere('r.published = :published')
            ->setParameter('asset', $assetId)->setParameter('published', true, ParameterType::BOOLEAN)->setMaxResults(1)->executeQuery()->fetchOne();
    }

    private function query(): QueryBuilder
    {
        return $this->connection->createQueryBuilder()
            ->select('r.asset_id', 'r.theme_id', 'r.draft', 'r.published')
            ->from('theme_area_media_references', 'r')
            ->orderBy('r.theme_id')->addOrderBy('r.asset_id');
    }

    /** @return list<MediaUse> */
    private function uses(QueryBuilder $query): array
    {
        $titles = [];
        $uses = [];
        foreach ($query->executeQuery()->fetchAllAssociative() as $row) {
            $id = $row['theme_id'];
            if (!isset($titles[$id])) {
                try {
                    $titles[$id] = $this->catalog->get($id)->name;
                } catch (ThemeInvalid|ThemeMissing) {
                    $titles[$id] = ucwords(str_replace('-', ' ', $id));
                }
            }
            $uses[] = new MediaUse($row['asset_id'], 'theme', $id, $titles[$id], (bool) $row['draft'], (bool) $row['published']);
        }

        return $uses;
    }
}
