<?php

declare(strict_types=1);

namespace App\Blog\Infrastructure\Persistence;

use App\Blog\Contracts\CommentModeration;
use App\Blog\Contracts\CommentSnapshot;
use App\Blog\Contracts\Event\CommentModerated;
use App\Identity\Contracts\PublicUsernames;
use Doctrine\DBAL\ArrayParameterType;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Contracts\EventDispatcher\EventDispatcherInterface;

#[AsAlias(CommentModeration::class)]
final readonly class DoctrineCommentModeration implements CommentModeration
{
    public function __construct(
        private Connection $connection,
        private EventDispatcherInterface $events,
        private ?PublicUsernames $authors = null,
    ) {
    }

    public function get(string $id): ?CommentSnapshot
    {
        return $this->forIds([$id])[$id] ?? null;
    }

    public function forIds(array $ids): array
    {
        $snapshots = [];
        foreach (array_chunk(array_values(array_unique($ids)), 500) as $batch) {
            $rows = $this->connection->createQueryBuilder()
                ->select('c.id', 'c.post_id', 'c.body', 'c.status', 'c.version', 'c.author_id', 'c.author_name', 'c.created_at',
                    'p.title AS post_title', 'p.published_slug AS post_slug', 'p.status AS post_status')
                ->from('blog_comments', 'c')->leftJoin('c', 'blog_posts', 'p', 'p.id = c.post_id')
                ->where('c.id IN (:ids)')->setParameter('ids', $batch, ArrayParameterType::STRING)
                ->executeQuery()->fetchAllAssociative();
            $names = $this->authors?->forIds(array_values(array_unique(array_column($rows, 'author_id')))) ?? [];
            foreach ($rows as $row) {
                $snapshots[$row['id']] = new CommentSnapshot(
                    $row['id'], $row['post_id'], $row['body'], $row['status'], (int) $row['version'],
                    $names[$row['author_id']] ?? $row['author_name'], $row['post_title'],
                    'published' === $row['post_status'] ? $row['post_slug'] : null,
                    new \DateTimeImmutable($row['created_at']),
                );
            }
        }

        return $snapshots;
    }

    public function hold(string $id, int $expectedVersion): bool
    {
        return $this->connection->transactional(function () use ($id, $expectedVersion): bool {
            $changed = $this->connection->createQueryBuilder()
                ->update('blog_comments')
                ->set('status', ':pending')->set('version', 'version + 1')->set('updated_at', ':updated')
                ->where('id = :id')->andWhere('version = :version')->andWhere('status = :approved')
                ->setParameter('id', $id)->setParameter('version', $expectedVersion)
                ->setParameter('pending', 'pending')->setParameter('approved', 'approved')
                ->setParameter('updated', (new \DateTimeImmutable())->format('Y-m-d H:i:s'))
                ->executeStatement();
            if (1 !== $changed) {
                return false;
            }
            $this->events->dispatch(new CommentModerated($id, $expectedVersion + 1, 'approved', 'pending', automatic: true));

            return true;
        });
    }
}
