<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20261102160726 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add versioned documents, optimistic draft versions, and published snapshots; preserve live pages.';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TEMPORARY TABLE __temp__content_pages AS SELECT title, slug, content, status, created_at, updated_at, published_at, id FROM content_pages');
        $this->addSql('DROP TABLE content_pages');
        $this->addSql('CREATE TABLE content_pages (title VARCHAR(200) NOT NULL, slug VARCHAR(160) NOT NULL, content CLOB NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, published_at DATETIME DEFAULT NULL, id VARCHAR(32) NOT NULL, draft_document CLOB DEFAULT NULL, published_title VARCHAR(200) DEFAULT NULL, published_slug VARCHAR(160) DEFAULT NULL, published_content CLOB DEFAULT NULL, published_document CLOB DEFAULT NULL, draft_version INTEGER DEFAULT 1 NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO content_pages (title, slug, content, status, created_at, updated_at, published_at, id) SELECT title, slug, content, status, created_at, updated_at, published_at, id FROM __temp__content_pages');
        $this->addSql('DROP TABLE __temp__content_pages');
        $this->addSql("UPDATE content_pages SET published_title = title, published_slug = slug, published_content = content WHERE status = 'published'");
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7989D9B62 ON content_pages (slug)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7AC0BAAB3 ON content_pages (published_slug)');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TEMPORARY TABLE __temp__content_pages AS SELECT title, slug, content, status, created_at, updated_at, published_at, id FROM content_pages');
        $this->addSql('DROP TABLE content_pages');
        $this->addSql('CREATE TABLE content_pages (title VARCHAR(200) NOT NULL, slug VARCHAR(160) NOT NULL, content CLOB NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, published_at DATETIME DEFAULT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO content_pages (title, slug, content, status, created_at, updated_at, published_at, id) SELECT title, slug, content, status, created_at, updated_at, published_at, id FROM __temp__content_pages');
        $this->addSql('DROP TABLE __temp__content_pages');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7989D9B62 ON content_pages (slug)');
    }
}
