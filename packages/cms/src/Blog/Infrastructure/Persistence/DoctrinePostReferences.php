<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Persistence;

use Cms89\Cms\Blog\Contracts\PostReference;
use Cms89\Cms\Blog\Contracts\PostReferences;
use Cms89\Cms\Blog\Domain\PostStatus;
use Doctrine\DBAL\ArrayParameterType;
use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Query\QueryBuilder;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

/** Uses plain SQL rather than the entity manager, whose cached entities may predate an unpublish. */
#[AsAlias(PostReferences::class)]
final readonly class DoctrinePostReferences implements PostReferences
{
    public function __construct(private Connection $connection)
    {
    }

    public function forIds(array $ids): array
    {
        $references = [];
        foreach (array_chunk(array_values(array_unique($ids)), 500) as $batch) {
            $rows = $this->query()->where('id IN (:ids)')->setParameter('ids', $batch, ArrayParameterType::STRING)
                ->executeQuery()->fetchAllAssociative();
            foreach ($rows as $row) {
                $references[(string) $row['id']] = self::reference($row);
            }
        }

        return $references;
    }

    public function published(string $slug): ?PostReference
    {
        $row = $this->query()->where('published_slug = :slug')->andWhere('status = :published')
            ->setParameter('slug', $slug)->setParameter('published', PostStatus::Published->value)
            ->setMaxResults(1)->executeQuery()->fetchAssociative();

        return false === $row ? null : self::reference($row);
    }

    private function query(): QueryBuilder
    {
        return $this->connection->createQueryBuilder()
            ->select('id', 'title', 'published_title', 'published_slug', 'status')->from('blog_posts');
    }

    /** @param array<string, mixed> $row */
    private static function reference(array $row): PostReference
    {
        $live = PostStatus::Published->value === $row['status'];

        return new PostReference(
            (string) $row['id'], (string) $row['title'],
            is_string($row['published_title']) ? $row['published_title'] : null,
            $live && is_string($row['published_slug']) ? $row['published_slug'] : null,
        );
    }
}
