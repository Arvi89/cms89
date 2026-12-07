<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261103093453 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Store per-theme draft and live sidebar areas, with indexed media references.';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TABLE theme_area_media_references (draft BOOLEAN NOT NULL, published BOOLEAN NOT NULL, theme_id VARCHAR(40) NOT NULL, asset_id VARCHAR(69) NOT NULL, PRIMARY KEY (theme_id, asset_id))');
        $this->addSql('CREATE INDEX theme_area_asset_idx ON theme_area_media_references (asset_id)');
        $this->addSql('ALTER TABLE theme_settings ADD COLUMN areas_by_id CLOB DEFAULT \'[]\' NOT NULL');
        $this->addSql('ALTER TABLE theme_settings ADD COLUMN active_areas CLOB DEFAULT \'[]\' NOT NULL');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('DROP TABLE theme_area_media_references');
        $this->addSql('CREATE TEMPORARY TABLE __temp__theme_settings AS SELECT version, active_id, settings_by_id, active_settings, id FROM theme_settings');
        $this->addSql('DROP TABLE theme_settings');
        $this->addSql('CREATE TABLE theme_settings (version INTEGER DEFAULT 1 NOT NULL, active_id VARCHAR(40) NOT NULL, settings_by_id CLOB NOT NULL, active_settings CLOB NOT NULL, id VARCHAR(20) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO theme_settings (version, active_id, settings_by_id, active_settings, id) SELECT version, active_id, settings_by_id, active_settings, id FROM __temp__theme_settings');
        $this->addSql('DROP TABLE __temp__theme_settings');
    }
}
