<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261107172032 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Store reusable named image galleries without copying their media assets';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TABLE media_galleries (version INTEGER DEFAULT 1 NOT NULL, name VARCHAR(120) NOT NULL, search_name VARCHAR(120) NOT NULL, images CLOB NOT NULL, layout VARCHAR(20) NOT NULL, column_count INTEGER NOT NULL, lightbox BOOLEAN NOT NULL, archived BOOLEAN NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE INDEX media_gallery_status_updated ON media_galleries (archived, updated_at, id)');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('DROP TABLE media_galleries');
    }
}
