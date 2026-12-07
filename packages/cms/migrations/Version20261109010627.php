<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20261109010627 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add ordered post series and draft/live reading preferences';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE blog_series (title VARCHAR(100) NOT NULL, slug VARCHAR(100) NOT NULL, description CLOB NOT NULL, post_ids CLOB NOT NULL, version INTEGER DEFAULT 1 NOT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_AF5FA4EC989D9B62 ON blog_series (slug)');
        $this->addSql('CREATE TEMPORARY TABLE __temp__blog_posts AS SELECT title, slug, document, text, excerpt, show_title, show_date, published_title, published_slug, published_document, published_text, published_excerpt, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id, featured_image, published_featured_image, seo, published_seo, taxonomy_ids, published_taxonomy_ids, published_updated_at FROM blog_posts');
        $this->addSql('DROP TABLE blog_posts');
        $this->addSql('CREATE TABLE blog_posts (title VARCHAR(200) NOT NULL, slug VARCHAR(160) NOT NULL, document CLOB NOT NULL, text CLOB NOT NULL, excerpt VARCHAR(500) NOT NULL, show_title BOOLEAN NOT NULL, show_date BOOLEAN NOT NULL, published_title VARCHAR(200) DEFAULT NULL, published_slug VARCHAR(160) DEFAULT NULL, published_document CLOB DEFAULT NULL, published_text CLOB DEFAULT NULL, published_excerpt VARCHAR(500) DEFAULT NULL, published_show_title BOOLEAN NOT NULL, published_show_date BOOLEAN NOT NULL, draft_version INTEGER DEFAULT 1 NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, published_at DATETIME DEFAULT NULL, id VARCHAR(32) NOT NULL, featured_image CLOB DEFAULT NULL, published_featured_image CLOB DEFAULT NULL, seo CLOB DEFAULT \'[]\' NOT NULL, published_seo CLOB DEFAULT \'[]\' NOT NULL, taxonomy_ids CLOB DEFAULT \'[]\' NOT NULL, published_taxonomy_ids CLOB DEFAULT \'[]\' NOT NULL, published_updated_at DATETIME DEFAULT NULL, series_id VARCHAR(32) DEFAULT NULL, published_series_id VARCHAR(32) DEFAULT NULL, show_toc BOOLEAN DEFAULT 0 NOT NULL, published_show_toc BOOLEAN DEFAULT 0 NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO blog_posts (title, slug, document, text, excerpt, show_title, show_date, published_title, published_slug, published_document, published_text, published_excerpt, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id, featured_image, published_featured_image, seo, published_seo, taxonomy_ids, published_taxonomy_ids, published_updated_at) SELECT title, slug, document, text, excerpt, show_title, show_date, published_title, published_slug, published_document, published_text, published_excerpt, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id, featured_image, published_featured_image, seo, published_seo, taxonomy_ids, published_taxonomy_ids, published_updated_at FROM __temp__blog_posts');
        $this->addSql('DROP TABLE __temp__blog_posts');
        $this->addSql('CREATE INDEX blog_published_date ON blog_posts (status, published_at, id)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_78B2F932AC0BAAB3 ON blog_posts (published_slug)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_78B2F932989D9B62 ON blog_posts (slug)');
        $this->addSql('CREATE INDEX blog_published_series ON blog_posts (published_series_id, status, published_at)');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('DROP TABLE blog_series');
        $this->addSql('CREATE TEMPORARY TABLE __temp__blog_posts AS SELECT title, slug, document, text, excerpt, featured_image, published_featured_image, show_title, show_date, published_title, published_slug, published_document, published_text, published_excerpt, published_show_title, published_show_date, seo, published_seo, taxonomy_ids, published_taxonomy_ids, draft_version, status, created_at, updated_at, published_updated_at, published_at, id FROM blog_posts');
        $this->addSql('DROP TABLE blog_posts');
        $this->addSql('CREATE TABLE blog_posts (title VARCHAR(200) NOT NULL, slug VARCHAR(160) NOT NULL, document CLOB NOT NULL, text CLOB NOT NULL, excerpt VARCHAR(500) NOT NULL, featured_image CLOB DEFAULT NULL, published_featured_image CLOB DEFAULT NULL, show_title BOOLEAN NOT NULL, show_date BOOLEAN NOT NULL, published_title VARCHAR(200) DEFAULT NULL, published_slug VARCHAR(160) DEFAULT NULL, published_document CLOB DEFAULT NULL, published_text CLOB DEFAULT NULL, published_excerpt VARCHAR(500) DEFAULT NULL, published_show_title BOOLEAN NOT NULL, published_show_date BOOLEAN NOT NULL, seo CLOB DEFAULT \'[]\' NOT NULL, published_seo CLOB DEFAULT \'[]\' NOT NULL, taxonomy_ids CLOB DEFAULT \'[]\' NOT NULL, published_taxonomy_ids CLOB DEFAULT \'[]\' NOT NULL, draft_version INTEGER DEFAULT 1 NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, published_updated_at DATETIME DEFAULT NULL, published_at DATETIME DEFAULT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO blog_posts (title, slug, document, text, excerpt, featured_image, published_featured_image, show_title, show_date, published_title, published_slug, published_document, published_text, published_excerpt, published_show_title, published_show_date, seo, published_seo, taxonomy_ids, published_taxonomy_ids, draft_version, status, created_at, updated_at, published_updated_at, published_at, id) SELECT title, slug, document, text, excerpt, featured_image, published_featured_image, show_title, show_date, published_title, published_slug, published_document, published_text, published_excerpt, published_show_title, published_show_date, seo, published_seo, taxonomy_ids, published_taxonomy_ids, draft_version, status, created_at, updated_at, published_updated_at, published_at, id FROM __temp__blog_posts');
        $this->addSql('DROP TABLE __temp__blog_posts');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_78B2F932989D9B62 ON blog_posts (slug)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_78B2F932AC0BAAB3 ON blog_posts (published_slug)');
        $this->addSql('CREATE INDEX blog_published_date ON blog_posts (status, published_at, id)');
    }
}
