<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261103162535 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add shared site identity settings and publication URL history.';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TABLE site_url_history (target_type VARCHAR(50) NOT NULL, target_id VARCHAR(32) NOT NULL, recorded_at DATETIME NOT NULL, path VARCHAR(255) NOT NULL, PRIMARY KEY (path))');
        $this->addSql('ALTER TABLE site_settings ADD COLUMN identity CLOB DEFAULT \'[]\' NOT NULL');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('DROP TABLE site_url_history');
        $this->addSql('CREATE TEMPORARY TABLE __temp__site_settings AS SELECT version, homepage_id, items, id FROM site_settings');
        $this->addSql('DROP TABLE site_settings');
        $this->addSql('CREATE TABLE site_settings (version INTEGER DEFAULT 1 NOT NULL, homepage_id VARCHAR(32) DEFAULT NULL, items CLOB NOT NULL, id VARCHAR(20) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO site_settings (version, homepage_id, items, id) SELECT version, homepage_id, items, id FROM __temp__site_settings');
        $this->addSql('DROP TABLE __temp__site_settings');
    }
}
