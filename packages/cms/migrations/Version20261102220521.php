<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261102220521 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create versioned blog posts and indexed draft/live media references';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TABLE blog_media_references (draft BOOLEAN NOT NULL, published BOOLEAN NOT NULL, post_id VARCHAR(32) NOT NULL, asset_id VARCHAR(69) NOT NULL, PRIMARY KEY (post_id, asset_id))');
        $this->addSql('CREATE INDEX blog_media_asset ON blog_media_references (asset_id, published)');
        $this->addSql('CREATE TABLE blog_posts (title VARCHAR(200) NOT NULL, slug VARCHAR(160) NOT NULL, document CLOB NOT NULL, text CLOB NOT NULL, excerpt VARCHAR(500) NOT NULL, show_title BOOLEAN NOT NULL, show_date BOOLEAN NOT NULL, published_title VARCHAR(200) DEFAULT NULL, published_slug VARCHAR(160) DEFAULT NULL, published_document CLOB DEFAULT NULL, published_text CLOB DEFAULT NULL, published_excerpt VARCHAR(500) DEFAULT NULL, published_show_title BOOLEAN NOT NULL, published_show_date BOOLEAN NOT NULL, draft_version INTEGER DEFAULT 1 NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, published_at DATETIME DEFAULT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_78B2F932989D9B62 ON blog_posts (slug)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_78B2F932AC0BAAB3 ON blog_posts (published_slug)');
        $this->addSql('CREATE INDEX blog_published_date ON blog_posts (status, published_at, id)');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('DROP TABLE blog_media_references');
        $this->addSql('DROP TABLE blog_posts');
    }
}
