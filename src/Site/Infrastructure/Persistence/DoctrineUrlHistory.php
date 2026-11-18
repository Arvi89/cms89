<?php

declare(strict_types=1);

namespace App\Site\Infrastructure\Persistence;

use App\Site\Contracts\PublishedUrlHistory;
use App\Site\Domain\UrlHistory;
use App\Site\Domain\UrlHistoryRepository;
use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\DBAL\Types\Types;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(PublishedUrlHistory::class)]
#[AsAlias(UrlHistoryRepository::class)]
final readonly class DoctrineUrlHistory implements PublishedUrlHistory, UrlHistoryRepository
{
    public function __construct(private Connection $connection)
    {
    }

    public function remember(string $path, string $targetType, string $targetId): void
    {
        $entry = new UrlHistory($path, $targetType, $targetId);
        $values = ['target_type' => $entry->targetType, 'target_id' => $entry->targetId, 'recorded_at' => $entry->recordedAt];
        $types = ['recorded_at' => Types::DATETIME_IMMUTABLE];
        if (0 < $this->connection->update('site_url_history', $values, ['path' => $path], $types)) {
            return;
        }
        try {
            $this->connection->insert('site_url_history', ['path' => $path, ...$values], $types);
        } catch (UniqueConstraintViolationException) {
            $this->connection->update('site_url_history', $values, ['path' => $path], $types);
        }
    }

    public function find(string $path): ?UrlHistory
    {
        if (!UrlHistory::validPath($path)) {
            return null;
        }
        $row = $this->connection->fetchAssociative('SELECT * FROM site_url_history WHERE path = ?', [$path]);

        return false === $row ? null : new UrlHistory($row['path'], $row['target_type'], $row['target_id'], new \DateTimeImmutable($row['recorded_at']));
    }
}
