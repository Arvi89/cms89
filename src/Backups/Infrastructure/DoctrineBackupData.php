<?php

declare(strict_types=1);

namespace App\Backups\Infrastructure;

use App\Backups\Contracts\BackupData;
use Doctrine\DBAL\Schema\Name\OptionallyQualifiedName;
use Doctrine\DBAL\Schema\Name\UnqualifiedName;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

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

    public function __construct(private EntityManagerInterface $em)
    {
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

    public function export(?callable $consumeTable = null): array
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
                $rows = $db->iterateAssociative('SELECT * FROM '.$table.' ORDER BY '.implode(', ', $order));
                $tables[$table] = null === $consumeTable ? iterator_to_array($rows, false) : $consumeTable($table, $rows);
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
            throw new \DomainException('This archive has missing or unsupported content tables.');
        }
        $counts = [];
        foreach ($this->columns() as $table => $columns) {
            $rows = $tables[$table];
            if (!is_iterable($rows) || is_array($rows) && !array_is_list($rows)) {
                throw new \DomainException('Invalid content table.');
            }
            $counts[$table] = 0;
            foreach ($rows as $row) {
                ++$counts[$table];
                if (null !== $maxRowsPerTable && $counts[$table] > $maxRowsPerTable) {
                    throw new \DomainException('Oversized content table.');
                }
                if (!is_array($row)) {
                    throw new \DomainException('Invalid content record.');
                }
                ksort($row);
                if (array_keys($row) !== array_keys($columns)) {
                    throw new \DomainException('The archive does not match this CMS schema.');
                }
                foreach ($columns as $name => $column) {
                    $value = $row[$name];
                    if (null === $value) {
                        if (!$column['nullable']) {
                            throw new \DomainException('A required content value is missing.');
                        }continue;
                    }
                    if (!is_scalar($value)) {
                        throw new \DomainException('An archive record has an invalid value.');
                    }
                    if (str_contains($column['type'], 'Json')) {
                        json_decode((string) $value, true, flags: JSON_THROW_ON_ERROR);
                    }
                    if (null !== $column['length'] && mb_strlen((string) $value) > $column['length']) {
                        throw new \DomainException('A content value exceeds its field limit.');
                    }
                    if (in_array($name, ['version', 'draft_version'], true) && (!is_numeric($value) || (int) $value < 1 || (int) $value > 1000000000)) {
                        throw new \DomainException('Invalid content version.');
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
                throw new \DomainException('The site changed since the review. Review the archive again before restoring.');
            }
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
                foreach ($tables[$table] as $row) {
                    foreach ($floors[$table] ?? [] as $column => $floor) {
                        $row[$column] = max($floor, (int) $row[$column]) + 1;
                    }
                    if ('publishing_schedules' === $table) {
                        $row['status'] = 'paused';
                        $row['error'] = 'Restored from an archive. Review this saved version and schedule it again.';
                    }
                    $db->insert($table, $row);
                }
            }
        });
        $this->em->clear();
    }
}
