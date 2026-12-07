<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261102235758 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Store the active theme and per-theme draft design preferences';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TABLE theme_settings (version INTEGER DEFAULT 1 NOT NULL, active_id VARCHAR(40) NOT NULL, settings_by_id CLOB NOT NULL, active_settings CLOB NOT NULL, id VARCHAR(20) NOT NULL, PRIMARY KEY (id))');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('DROP TABLE theme_settings');
    }
}
