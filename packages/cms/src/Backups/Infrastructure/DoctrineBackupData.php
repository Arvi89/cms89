<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\Infrastructure;

use Cms89\Cms\Backups\Application\BackupData;
use Cms89\Cms\Backups\Contracts\BackupReviewChanged;
use Cms89\Cms\Backups\Contracts\RetainedMediaAssets;
use Cms89\Cms\Shared\Error\UserFacingError;
use Doctrine\DBAL\ArrayParameterType;
use Doctrine\DBAL\Schema\Name\OptionallyQualifiedName;
use Doctrine\DBAL\Schema\Name\UnqualifiedName;
use Doctrine\DBAL\Types\BooleanType;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

#[AsAlias(BackupData::class)]
final readonly class DoctrineBackupData implements BackupData
{
    // A deliberate content allowlist. Never export credentials or plugin inboxes.
    private const TABLES = [
        'content_pages', 'blog_posts', 'blog_series', 'blog_taxonomy_terms', 'blog_post_taxonomies',
        'blog_comments', 'blog_comment_settings', 'media_folders', 'media_assets', 'media_galleries',
        'content_media_references', 'blog_media_references', 'pattern_media_references',
        'content_patterns', 'history_revisions', 'site_settings', 'site_url_history',
        'theme_settings', 'theme_area_media_references', 'publishing_schedules',
    ];

    // Older installations could leave page and post snapshots after deleting their content.
    private const ORPHAN_REVISIONS = <<<'SQL'
        (type = 'page' AND NOT EXISTS (SELECT 1 FROM content_pages WHERE content_pages.id = history_revisions.content_id))
        OR (type = 'post' AND NOT EXISTS (SELECT 1 FROM blog_posts WHERE blog_posts.id = history_revisions.content_id))
        SQL;

    /** @param iterable<RetainedMediaAssets> $mediaReferences */
    public function __construct(
        private EntityManagerInterface $em,
        #[AutowireIterator('app.backup_retained_media')] private iterable $mediaReferences = [],
    ) {
    }

    private function columns(): array
    {
        $manager = $this->em->getConnection()->createSchemaManager();
        $schema = [];
        foreach (self::TABLES as $table) {
            foreach ($manager->listTableColumns($table) as $column) {
                $schema[$table][$column->getName()] = [
                    'type' => $column->getType()::class, 'nullable' => !$column->getNotnull(), 'length' => $column->getLength(),
                ];
            }
            ksort($schema[$table]);
        }
        ksort($schema);

        return $schema;
    }

    public function schema(): string
    {
        return hash('sha256', json_encode($this->columns(), JSON_THROW_ON_ERROR));
    }

    public function export(callable $consumeTable): array
    {
        $db = $this->em->getConnection();

        return $db->transactional(function () use ($db, $consumeTable): array {
            $manager = $db->createSchemaManager();
            $platform = $db->getDatabasePlatform();
            $tables = [];
            foreach (self::TABLES as $table) {
                $key = $manager->introspectTablePrimaryKeyConstraint(OptionallyQualifiedName::unquoted($table));
                if (null === $key) {
                    throw new \LogicException('Backup tables need a stable primary key: '.$table);
                }
                $order = array_map(static fn (UnqualifiedName $column): string => $column->toSQL($platform), $key->getColumnNames());
                $where = 'history_revisions' === $table ? ' WHERE NOT ('.self::ORPHAN_REVISIONS.')' : '';
                $rows = $db->iterateAssociative('SELECT * FROM '.$table.$where.' ORDER BY '.implode(', ', $order));
                $tables[$table] = $consumeTable($table, $rows);
            }

            return $tables;
        });
    }

    public function fingerprint(): string
    {
        $hash = hash_init('sha256');
        $this->export(static function (string $table, iterable $rows) use ($hash): void {
            hash_update($hash, $table."\n");
            foreach ($rows as $row) {
                ksort($row);
                hash_update($hash, json_encode($row, JSON_THROW_ON_ERROR)."\n");
            }
        });

        return hash_final($hash);
    }

    public function validate(array $tables, ?int $maxRowsPerTable = null): array
    {
        $names = array_keys($tables);
        sort($names);
        $expected = self::TABLES;
        sort($expected);
        if ($names !== $expected) {
            throw new UserFacingError('This archive has missing or unsupported content tables.');
        }
        $counts = [];
        foreach ($this->columns() as $table => $columns) {
            $rows = $tables[$table];
            if (!is_iterable($rows) || is_array($rows) && !array_is_list($rows)) {
                throw new UserFacingError('Invalid content table.');
            }
            $counts[$table] = 0;
            foreach ($rows as $row) {
                ++$counts[$table];
                if (null !== $maxRowsPerTable && $counts[$table] > $maxRowsPerTable) {
                    throw new UserFacingError('Oversized content table.');
                }
                if (!is_array($row)) {
                    throw new UserFacingError('Invalid content record.');
                }
                ksort($row);
                if (array_keys($row) !== array_keys($columns)) {
                    throw new UserFacingError('The archive does not match this CMS schema.');
                }
                foreach ($columns as $name => $column) {
                    $value = $row[$name];
                    if (null === $value) {
                        if (!$column['nullable']) {
                            throw new UserFacingError('A required content value is missing.');
                        }continue;
                    }
                    if (!is_scalar($value)) {
                        throw new UserFacingError('An archive record has an invalid value.');
                    }
                    if (str_contains($column['type'], 'Json')) {
                        json_decode((string) $value, true, flags: JSON_THROW_ON_ERROR);
                    }
                    if (null !== $column['length'] && mb_strlen((string) $value) > $column['length']) {
                        throw new UserFacingError('A content value exceeds its field limit.');
                    }
                    if (in_array($name, ['version', 'draft_version'], true) && (!is_numeric($value) || (int) $value < 1 || (int) $value > 1000000000)) {
                        throw new UserFacingError('Invalid content version.');
                    }
                }
            }
        }

        return $counts;
    }

    public function restore(array $tables, string $expectedFingerprint): void
    {
        $this->validate($tables);
        $db = $this->em->getConnection();
        $db->transactional(function () use ($db, $tables, $expectedFingerprint): void {
            if (!hash_equals($expectedFingerprint, $this->fingerprint())) {
                throw new BackupReviewChanged();
            }
            $retainedMedia = $this->retainedMedia();
            $floors = [];
            $schema = $this->columns();
            foreach (self::TABLES as $table) {
                $columns = array_keys($schema[$table]);
                foreach (['version', 'draft_version'] as $version) {
                    if (in_array($version, $columns, true)) {
                        $floors[$table][$version] = (int) $db->fetchOne('SELECT COALESCE(MAX('.$version.'),0) FROM '.$table);
                    }
                }
                $db->executeStatement('DELETE FROM '.$table);
            }
            $db->executeStatement('DELETE FROM publishing_previews');
            foreach (self::TABLES as $table) {
                // Booleans need their type: PostgreSQL rejects false bound as an empty string.
                $types = array_map(static fn (): string => Types::BOOLEAN, array_filter(
                    $schema[$table], static fn (array $column): bool => is_a($column['type'], BooleanType::class, true),
                ));
                foreach ($tables[$table] as $row) {
                    foreach ($floors[$table] ?? [] as $column => $floor) {
                        $row[$column] = max($floor, (int) $row[$column]) + 1;
                    }
                    if ('publishing_schedules' === $table) {
                        $row['status'] = 'paused';
                        $row['error'] = 'Restored from an archive. Review this saved version and schedule it again.';
                    }
                    if ('media_assets' === $table && isset($retainedMedia[$row['id']])) {
                        $existing = $retainedMedia[$row['id']];
                        if ($row['blob_key'] !== $existing['blob_key'] || $row['source_url'] !== $existing['source_url']) {
                            throw new UserFacingError('The archive conflicts with a media asset used by an installed extension.');
                        }
                        unset($retainedMedia[$row['id']]);
                    }
                    $db->insert($table, $row, $types);
                }
                if ('media_assets' === $table && [] !== $retainedMedia) {
                    $folders = array_fill_keys($db->fetchFirstColumn('SELECT id FROM media_folders'), true);
                    foreach ($retainedMedia as $row) {
                        if (null !== $row['folder_id'] && !isset($folders[$row['folder_id']])) {
                            $row['folder_id'] = null;
                        }
                        $row['version'] = max((int) $row['version'], $floors[$table]['version']) + 1;
                        $db->insert($table, $row, $types);
                    }
                }
            }
            $db->executeStatement('DELETE FROM history_revisions WHERE '.self::ORPHAN_REVISIONS);
        });
        $this->em->clear();
    }

    /** @return array<string, array<string, mixed>> */
    private function retainedMedia(): array
    {
        $ids = [];
        foreach ($this->mediaReferences as $provider) {
            foreach ($provider->assetIds() as $id) {
                $ids[$id] = true;
            }
        }

        $assets = [];
        foreach (array_chunk(array_keys($ids), 400) as $batch) {
            $rows = $this->em->getConnection()->executeQuery(
                'SELECT * FROM media_assets WHERE id IN (?)',
                [$batch],
                [ArrayParameterType::STRING],
            )->iterateAssociative();
            foreach ($rows as $row) {
                $assets[$row['id']] = $row;
            }
        }

        return $assets;
    }
}
