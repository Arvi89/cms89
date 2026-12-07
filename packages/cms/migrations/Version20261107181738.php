<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261107181738 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add versioned library metadata and reversible media archiving.';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TEMPORARY TABLE __temp__media_assets AS SELECT blob_key, search_name, name, mime_type, width, height, bytes, folder_id, scope, created_at, id, source_url FROM media_assets');
        $this->addSql('DROP TABLE media_assets');
        $this->addSql('CREATE TABLE media_assets (blob_key VARCHAR(69) DEFAULT NULL, search_name VARCHAR(200) NOT NULL, name VARCHAR(200) NOT NULL, mime_type VARCHAR(50) NOT NULL, width INTEGER NOT NULL, height INTEGER NOT NULL, bytes INTEGER NOT NULL, folder_id VARCHAR(32) DEFAULT NULL, scope VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, id VARCHAR(69) NOT NULL, source_url VARCHAR(2048) DEFAULT NULL, version INTEGER DEFAULT 1 NOT NULL, title VARCHAR(200) DEFAULT \'\' NOT NULL, alt VARCHAR(500) DEFAULT \'\' NOT NULL, caption CLOB DEFAULT \'\' NOT NULL, search_text CLOB DEFAULT NULL, archived BOOLEAN DEFAULT 0 NOT NULL, updated_at DATETIME DEFAULT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO media_assets (blob_key, search_name, name, mime_type, width, height, bytes, folder_id, scope, created_at, id, source_url) SELECT blob_key, search_name, name, mime_type, width, height, bytes, folder_id, scope, created_at, id, source_url FROM __temp__media_assets');
        $this->addSql('DROP TABLE __temp__media_assets');
        $this->addSql('CREATE INDEX media_asset_folder ON media_assets (folder_id)');
        $this->addSql('CREATE INDEX media_asset_created ON media_assets (created_at)');
        $this->addSql('CREATE INDEX media_asset_status_created ON media_assets (archived, created_at, id)');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TEMPORARY TABLE __temp__media_assets AS SELECT blob_key, source_url, search_name, name, mime_type, width, height, bytes, folder_id, scope, created_at, id FROM media_assets');
        $this->addSql('DROP TABLE media_assets');
        $this->addSql('CREATE TABLE media_assets (blob_key VARCHAR(69) DEFAULT NULL, source_url VARCHAR(2048) DEFAULT NULL, search_name VARCHAR(200) NOT NULL, name VARCHAR(200) NOT NULL, mime_type VARCHAR(50) NOT NULL, width INTEGER NOT NULL, height INTEGER NOT NULL, bytes INTEGER NOT NULL, folder_id VARCHAR(32) DEFAULT NULL, scope VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, id VARCHAR(69) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO media_assets (blob_key, source_url, search_name, name, mime_type, width, height, bytes, folder_id, scope, created_at, id) SELECT blob_key, source_url, search_name, name, mime_type, width, height, bytes, folder_id, scope, created_at, id FROM __temp__media_assets');
        $this->addSql('DROP TABLE __temp__media_assets');
        $this->addSql('CREATE INDEX media_asset_folder ON media_assets (folder_id)');
        $this->addSql('CREATE INDEX media_asset_created ON media_assets (created_at)');
    }
}
