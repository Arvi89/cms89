<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261102232856 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add member accounts, revision history, taxonomy, search/sharing metadata and block patterns';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TABLE blog_post_taxonomies (draft BOOLEAN NOT NULL, published BOOLEAN NOT NULL, post_id VARCHAR(32) NOT NULL, term_id VARCHAR(32) NOT NULL, PRIMARY KEY (post_id, term_id))');
        $this->addSql('CREATE INDEX blog_term_published ON blog_post_taxonomies (term_id, published, post_id)');
        $this->addSql('CREATE TABLE blog_taxonomy_terms (type VARCHAR(20) NOT NULL, name VARCHAR(100) NOT NULL, slug VARCHAR(100) NOT NULL, version INTEGER DEFAULT 1 NOT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE UNIQUE INDEX blog_term_type_slug ON blog_taxonomy_terms (type, slug)');
        $this->addSql('CREATE TABLE content_patterns (name VARCHAR(120) NOT NULL, document CLOB NOT NULL, blocks INTEGER NOT NULL, version INTEGER DEFAULT 1 NOT NULL, updated_at DATETIME NOT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE TABLE history_revisions (type VARCHAR(32) NOT NULL, content_id VARCHAR(32) NOT NULL, content_version INTEGER NOT NULL, snapshot CLOB NOT NULL, status VARCHAR(20) NOT NULL, actor_id VARCHAR(32) DEFAULT NULL, created_at DATETIME NOT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE UNIQUE INDEX history_unique_version ON history_revisions (type, content_id, content_version)');
        $this->addSql('CREATE TABLE identity_account_settings (registration_enabled BOOLEAN DEFAULT 0 NOT NULL, version INTEGER DEFAULT 1 NOT NULL, id VARCHAR(20) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE TABLE identity_account_tokens (token_hash VARCHAR(64) NOT NULL, user_id VARCHAR(32) NOT NULL, email VARCHAR(180) NOT NULL, user_version INTEGER NOT NULL, purpose VARCHAR(10) NOT NULL, expires_at DATETIME NOT NULL, used_at DATETIME DEFAULT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE INDEX identity_token_account_purpose ON identity_account_tokens (user_id, purpose)');
        $this->addSql('CREATE TABLE pattern_media_references (pattern_id VARCHAR(32) NOT NULL, asset_id VARCHAR(69) NOT NULL, PRIMARY KEY (pattern_id, asset_id))');
        $this->addSql('CREATE INDEX pattern_media_asset ON pattern_media_references (asset_id)');
        $this->addSql('CREATE INDEX blog_comment_author_date ON blog_comments (author_id, created_at, id)');
        $this->addSql('ALTER TABLE blog_posts ADD COLUMN seo CLOB DEFAULT \'[]\' NOT NULL');
        $this->addSql('ALTER TABLE blog_posts ADD COLUMN published_seo CLOB DEFAULT \'[]\' NOT NULL');
        $this->addSql('ALTER TABLE blog_posts ADD COLUMN taxonomy_ids CLOB DEFAULT \'[]\' NOT NULL');
        $this->addSql('ALTER TABLE blog_posts ADD COLUMN published_taxonomy_ids CLOB DEFAULT \'[]\' NOT NULL');
        $this->addSql('ALTER TABLE blog_posts ADD COLUMN published_updated_at DATETIME DEFAULT NULL');
        $this->addSql('ALTER TABLE content_pages ADD COLUMN seo CLOB DEFAULT \'[]\' NOT NULL');
        $this->addSql('ALTER TABLE content_pages ADD COLUMN published_seo CLOB DEFAULT \'[]\' NOT NULL');
        $this->addSql('ALTER TABLE content_pages ADD COLUMN published_updated_at DATETIME DEFAULT NULL');
        $this->addSql('ALTER TABLE identity_users ADD COLUMN display_name VARCHAR(80) DEFAULT \'Member\' NOT NULL');
        $this->addSql('ALTER TABLE identity_users ADD COLUMN email_verified BOOLEAN DEFAULT 1 NOT NULL');

        $this->addSql("UPDATE content_pages SET published_updated_at = COALESCE(published_at, updated_at) WHERE status = 'published'");
        $this->addSql("UPDATE blog_posts SET published_updated_at = COALESCE(published_at, updated_at) WHERE status = 'published'");

        // Capture a baseline without changing the current draft or live snapshot.
        // Reads intentionally use pre-migration columns: queued SQL runs later.
        foreach (['page' => 'content_pages', 'post' => 'blog_posts'] as $type => $table) {
            foreach ($this->connection->fetchAllAssociative('SELECT * FROM '.$table) as $row) {
                $document = 'page' === $type ? ($row['draft_document'] ?? null) : $row['document'];
                $snapshot = [
                    'title' => $row['title'], 'slug' => $row['slug'],
                    'document' => null === $document ? $this->plainDocument($row['content']) : json_decode($document, true, flags: JSON_THROW_ON_ERROR),
                    'showTitle' => (bool) $row['show_title'], 'showDate' => (bool) $row['show_date'],
                    'seo' => ['title' => '', 'description' => '', 'socialTitle' => '', 'socialDescription' => '', 'socialImage' => null, 'noIndex' => false],
                ];
                if ('post' === $type) {
                    $snapshot += ['excerpt' => $row['excerpt'], 'featuredImage' => null === $row['featured_image'] ? null : json_decode($row['featured_image'], true, flags: JSON_THROW_ON_ERROR), 'taxonomyIds' => []];
                }
                $this->addSql('INSERT INTO history_revisions (id, type, content_id, content_version, snapshot, status, actor_id, created_at) VALUES (?, ?, ?, ?, ?, ?, NULL, ?)', [
                    bin2hex(random_bytes(16)), $type, $row['id'], $row['draft_version'], json_encode($snapshot, JSON_THROW_ON_ERROR), $row['status'], $row['updated_at'],
                ]);
            }
        }
    }

    private function plainDocument(string $text): array
    {
        return [
            'version' => 1, 'type' => 'doc',
            'content' => array_map(static fn (string $line): array => '' === $line
                ? ['type' => 'paragraph']
                : ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $line]]],
                preg_split('/\R/u', $text) ?: [''],
            ),
        ];
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('DROP TABLE blog_post_taxonomies');
        $this->addSql('DROP TABLE blog_taxonomy_terms');
        $this->addSql('DROP TABLE content_patterns');
        $this->addSql('DROP TABLE history_revisions');
        $this->addSql('DROP TABLE identity_account_settings');
        $this->addSql('DROP TABLE identity_account_tokens');
        $this->addSql('DROP TABLE pattern_media_references');
        $this->addSql('DROP INDEX blog_comment_author_date');
        $this->addSql('CREATE TEMPORARY TABLE __temp__blog_posts AS SELECT title, slug, document, text, excerpt, featured_image, published_featured_image, show_title, show_date, published_title, published_slug, published_document, published_text, published_excerpt, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id FROM blog_posts');
        $this->addSql('DROP TABLE blog_posts');
        $this->addSql('CREATE TABLE blog_posts (title VARCHAR(200) NOT NULL, slug VARCHAR(160) NOT NULL, document CLOB NOT NULL, text CLOB NOT NULL, excerpt VARCHAR(500) NOT NULL, featured_image CLOB DEFAULT NULL, published_featured_image CLOB DEFAULT NULL, show_title BOOLEAN NOT NULL, show_date BOOLEAN NOT NULL, published_title VARCHAR(200) DEFAULT NULL, published_slug VARCHAR(160) DEFAULT NULL, published_document CLOB DEFAULT NULL, published_text CLOB DEFAULT NULL, published_excerpt VARCHAR(500) DEFAULT NULL, published_show_title BOOLEAN NOT NULL, published_show_date BOOLEAN NOT NULL, draft_version INTEGER DEFAULT 1 NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, published_at DATETIME DEFAULT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO blog_posts (title, slug, document, text, excerpt, featured_image, published_featured_image, show_title, show_date, published_title, published_slug, published_document, published_text, published_excerpt, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id) SELECT title, slug, document, text, excerpt, featured_image, published_featured_image, show_title, show_date, published_title, published_slug, published_document, published_text, published_excerpt, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id FROM __temp__blog_posts');
        $this->addSql('DROP TABLE __temp__blog_posts');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_78B2F932989D9B62 ON blog_posts (slug)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_78B2F932AC0BAAB3 ON blog_posts (published_slug)');
        $this->addSql('CREATE INDEX blog_published_date ON blog_posts (status, published_at, id)');
        $this->addSql('CREATE TEMPORARY TABLE __temp__content_pages AS SELECT route_key, title, slug, content, draft_document, published_title, published_slug, published_content, published_document, show_title, show_date, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id FROM content_pages');
        $this->addSql('DROP TABLE content_pages');
        $this->addSql('CREATE TABLE content_pages (route_key VARCHAR(80) DEFAULT NULL, title VARCHAR(200) NOT NULL, slug VARCHAR(160) NOT NULL, content CLOB NOT NULL, draft_document CLOB DEFAULT NULL, published_title VARCHAR(200) DEFAULT NULL, published_slug VARCHAR(160) DEFAULT NULL, published_content CLOB DEFAULT NULL, published_document CLOB DEFAULT NULL, show_title BOOLEAN DEFAULT 1 NOT NULL, show_date BOOLEAN DEFAULT 1 NOT NULL, published_show_title BOOLEAN DEFAULT 1 NOT NULL, published_show_date BOOLEAN DEFAULT 1 NOT NULL, draft_version INTEGER DEFAULT 1 NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, published_at DATETIME DEFAULT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO content_pages (route_key, title, slug, content, draft_document, published_title, published_slug, published_content, published_document, show_title, show_date, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id) SELECT route_key, title, slug, content, draft_document, published_title, published_slug, published_content, published_document, show_title, show_date, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id FROM __temp__content_pages');
        $this->addSql('DROP TABLE __temp__content_pages');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7A81968C3 ON content_pages (route_key)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7989D9B62 ON content_pages (slug)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7AC0BAAB3 ON content_pages (published_slug)');
        $this->addSql('CREATE TEMPORARY TABLE __temp__identity_users AS SELECT email, password_hash, roles, active, version, id FROM identity_users');
        $this->addSql('DROP TABLE identity_users');
        $this->addSql('CREATE TABLE identity_users (email VARCHAR(180) NOT NULL, password_hash VARCHAR(255) NOT NULL, roles CLOB NOT NULL, active BOOLEAN DEFAULT 1 NOT NULL, version INTEGER DEFAULT 1 NOT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO identity_users (email, password_hash, roles, active, version, id) SELECT email, password_hash, roles, active, version, id FROM __temp__identity_users');
        $this->addSql('DROP TABLE __temp__identity_users');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_FED8EF19E7927C74 ON identity_users (email)');
    }
}
