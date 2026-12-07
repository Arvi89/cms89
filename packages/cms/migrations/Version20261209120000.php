<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\AbstractMySQLPlatform;
use Doctrine\DBAL\Platforms\PostgreSQLPlatform;
use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Remembers which included themes an administrator removed from Appearance. They ship
 * with CMS89, so they are hidden rather than deleted. A table of its own keeps site
 * backups, which copy theme_settings, restorable across this update.
 */
final class Version20261209120000 extends AbstractMigration
{
    private const array SQL = [
        SQLitePlatform::class => 'CREATE TABLE theme_removals (theme_id VARCHAR(40) NOT NULL, removed_at DATETIME NOT NULL, PRIMARY KEY (theme_id))',
        PostgreSQLPlatform::class => 'CREATE TABLE theme_removals (theme_id VARCHAR(40) NOT NULL, removed_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, PRIMARY KEY (theme_id))',
        AbstractMySQLPlatform::class => 'CREATE TABLE theme_removals (theme_id VARCHAR(40) NOT NULL, removed_at DATETIME NOT NULL, PRIMARY KEY (theme_id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`',
    ];

    public function getDescription(): string
    {
        return 'Remember the included themes removed from Appearance';
    }

    public function up(Schema $schema): void
    {
        foreach (self::SQL as $platform => $sql) {
            if ($this->platform instanceof $platform) {
                $this->addSql($sql);

                return;
            }
        }
        $this->abortIf(true, 'CMS89 supports SQLite, PostgreSQL and MySQL.');
    }

    public function down(Schema $schema): void
    {
        // Removed included themes show up in Appearance again.
        $this->addSql('DROP TABLE theme_removals');
    }

    public function isTransactional(): bool
    {
        // MySQL commits schema changes on its own.
        return !$this->platform instanceof AbstractMySQLPlatform;
    }
}
