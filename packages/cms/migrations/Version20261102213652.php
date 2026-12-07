<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261102213652 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add draft/live page display preferences and active, versioned user accounts';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('ALTER TABLE content_pages ADD COLUMN show_title BOOLEAN DEFAULT 1 NOT NULL');
        $this->addSql('ALTER TABLE content_pages ADD COLUMN show_date BOOLEAN DEFAULT 1 NOT NULL');
        $this->addSql('ALTER TABLE content_pages ADD COLUMN published_show_title BOOLEAN DEFAULT 1 NOT NULL');
        $this->addSql('ALTER TABLE content_pages ADD COLUMN published_show_date BOOLEAN DEFAULT 1 NOT NULL');
        // The selected homepage previously omitted its publication date.
        $this->addSql("UPDATE content_pages SET show_date = 0, published_show_date = 0 WHERE id IN (SELECT homepage_id FROM site_settings WHERE id = 'site')");
        $this->addSql('ALTER TABLE identity_users ADD COLUMN active BOOLEAN DEFAULT 1 NOT NULL');
        $this->addSql('ALTER TABLE identity_users ADD COLUMN version INTEGER DEFAULT 1 NOT NULL');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TEMPORARY TABLE __temp__content_pages AS SELECT title, slug, content, draft_document, published_title, published_slug, published_content, published_document, draft_version, status, created_at, updated_at, published_at, id FROM content_pages');
        $this->addSql('DROP TABLE content_pages');
        $this->addSql('CREATE TABLE content_pages (title VARCHAR(200) NOT NULL, slug VARCHAR(160) NOT NULL, content CLOB NOT NULL, draft_document CLOB DEFAULT NULL, published_title VARCHAR(200) DEFAULT NULL, published_slug VARCHAR(160) DEFAULT NULL, published_content CLOB DEFAULT NULL, published_document CLOB DEFAULT NULL, draft_version INTEGER DEFAULT 1 NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, published_at DATETIME DEFAULT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO content_pages (title, slug, content, draft_document, published_title, published_slug, published_content, published_document, draft_version, status, created_at, updated_at, published_at, id) SELECT title, slug, content, draft_document, published_title, published_slug, published_content, published_document, draft_version, status, created_at, updated_at, published_at, id FROM __temp__content_pages');
        $this->addSql('DROP TABLE __temp__content_pages');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7989D9B62 ON content_pages (slug)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7AC0BAAB3 ON content_pages (published_slug)');
        $this->addSql('CREATE TEMPORARY TABLE __temp__identity_users AS SELECT email, password_hash, roles, id FROM identity_users');
        $this->addSql('DROP TABLE identity_users');
        $this->addSql('CREATE TABLE identity_users (email VARCHAR(180) NOT NULL, password_hash VARCHAR(255) NOT NULL, roles CLOB NOT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO identity_users (email, password_hash, roles, id) SELECT email, password_hash, roles, id FROM __temp__identity_users');
        $this->addSql('DROP TABLE __temp__identity_users');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_FED8EF19E7927C74 ON identity_users (email)');
    }
}
