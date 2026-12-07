<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261103104820 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Publish page sidebar preferences independently from reusable theme sidebar variations.';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('ALTER TABLE content_pages ADD COLUMN sidebar CLOB DEFAULT \'[]\' NOT NULL');
        $this->addSql('ALTER TABLE content_pages ADD COLUMN published_sidebar CLOB DEFAULT \'[]\' NOT NULL');
        $this->addSql('ALTER TABLE theme_settings ADD COLUMN variations_by_id CLOB DEFAULT \'[]\' NOT NULL');
        $this->addSql('ALTER TABLE theme_settings ADD COLUMN active_variations CLOB DEFAULT \'[]\' NOT NULL');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TEMPORARY TABLE __temp__content_pages AS SELECT route_key, title, slug, content, draft_document, published_title, published_slug, published_content, published_document, show_title, show_date, published_show_title, published_show_date, seo, published_seo, draft_version, status, created_at, updated_at, published_updated_at, published_at, id FROM content_pages');
        $this->addSql('DROP TABLE content_pages');
        $this->addSql('CREATE TABLE content_pages (route_key VARCHAR(80) DEFAULT NULL, title VARCHAR(200) NOT NULL, slug VARCHAR(160) NOT NULL, content CLOB NOT NULL, draft_document CLOB DEFAULT NULL, published_title VARCHAR(200) DEFAULT NULL, published_slug VARCHAR(160) DEFAULT NULL, published_content CLOB DEFAULT NULL, published_document CLOB DEFAULT NULL, show_title BOOLEAN DEFAULT 1 NOT NULL, show_date BOOLEAN DEFAULT 1 NOT NULL, published_show_title BOOLEAN DEFAULT 1 NOT NULL, published_show_date BOOLEAN DEFAULT 1 NOT NULL, seo CLOB DEFAULT \'[]\' NOT NULL, published_seo CLOB DEFAULT \'[]\' NOT NULL, draft_version INTEGER DEFAULT 1 NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, published_updated_at DATETIME DEFAULT NULL, published_at DATETIME DEFAULT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO content_pages (route_key, title, slug, content, draft_document, published_title, published_slug, published_content, published_document, show_title, show_date, published_show_title, published_show_date, seo, published_seo, draft_version, status, created_at, updated_at, published_updated_at, published_at, id) SELECT route_key, title, slug, content, draft_document, published_title, published_slug, published_content, published_document, show_title, show_date, published_show_title, published_show_date, seo, published_seo, draft_version, status, created_at, updated_at, published_updated_at, published_at, id FROM __temp__content_pages');
        $this->addSql('DROP TABLE __temp__content_pages');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7A81968C3 ON content_pages (route_key)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7989D9B62 ON content_pages (slug)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7AC0BAAB3 ON content_pages (published_slug)');
        $this->addSql('CREATE TEMPORARY TABLE __temp__theme_settings AS SELECT version, active_id, settings_by_id, active_settings, areas_by_id, active_areas, id FROM theme_settings');
        $this->addSql('DROP TABLE theme_settings');
        $this->addSql('CREATE TABLE theme_settings (version INTEGER DEFAULT 1 NOT NULL, active_id VARCHAR(40) NOT NULL, settings_by_id CLOB NOT NULL, active_settings CLOB NOT NULL, areas_by_id CLOB DEFAULT \'[]\' NOT NULL, active_areas CLOB DEFAULT \'[]\' NOT NULL, id VARCHAR(20) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO theme_settings (version, active_id, settings_by_id, active_settings, areas_by_id, active_areas, id) SELECT version, active_id, settings_by_id, active_settings, areas_by_id, active_areas, id FROM __temp__theme_settings');
        $this->addSql('DROP TABLE __temp__theme_settings');
    }
}
