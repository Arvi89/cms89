<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261102191349 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add reusable site media assets and virtual folders without changing existing page image URLs.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE media_assets (blob_key VARCHAR(69) NOT NULL, search_name VARCHAR(200) NOT NULL, name VARCHAR(200) NOT NULL, mime_type VARCHAR(50) NOT NULL, width INTEGER NOT NULL, height INTEGER NOT NULL, bytes INTEGER NOT NULL, folder_id VARCHAR(32) DEFAULT NULL, scope VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, id VARCHAR(69) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE INDEX media_asset_folder ON media_assets (folder_id)');
        $this->addSql('CREATE INDEX media_asset_created ON media_assets (created_at)');
        $this->addSql('CREATE TABLE media_folders (name VARCHAR(100) NOT NULL, scope VARCHAR(20) NOT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE media_assets');
        $this->addSql('DROP TABLE media_folders');
    }
}
