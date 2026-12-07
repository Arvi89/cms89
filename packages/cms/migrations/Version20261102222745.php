<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261102222745 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add moderated blog comments and an editable Blog feature page';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TABLE blog_comments (post_id VARCHAR(32) NOT NULL, author_id VARCHAR(32) NOT NULL, author_name VARCHAR(80) NOT NULL, body CLOB NOT NULL, status VARCHAR(20) NOT NULL, version INTEGER DEFAULT 1 NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE INDEX blog_comment_post_status_date ON blog_comments (post_id, status, created_at, id)');
        $this->addSql('CREATE INDEX blog_comment_moderation_date ON blog_comments (status, created_at, id)');
        $this->addSql('CREATE TEMPORARY TABLE __temp__content_pages AS SELECT title, slug, content, status, created_at, updated_at, published_at, id, draft_document, published_title, published_slug, published_content, published_document, draft_version, show_title, show_date, published_show_title, published_show_date FROM content_pages');
        $this->addSql('DROP TABLE content_pages');
        $this->addSql('CREATE TABLE content_pages (title VARCHAR(200) NOT NULL, slug VARCHAR(160) NOT NULL, content CLOB NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, published_at DATETIME DEFAULT NULL, id VARCHAR(32) NOT NULL, draft_document CLOB DEFAULT NULL, published_title VARCHAR(200) DEFAULT NULL, published_slug VARCHAR(160) DEFAULT NULL, published_content CLOB DEFAULT NULL, published_document CLOB DEFAULT NULL, draft_version INTEGER DEFAULT 1 NOT NULL, show_title BOOLEAN DEFAULT 1 NOT NULL, show_date BOOLEAN DEFAULT 1 NOT NULL, published_show_title BOOLEAN DEFAULT 1 NOT NULL, published_show_date BOOLEAN DEFAULT 1 NOT NULL, route_key VARCHAR(80) DEFAULT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO content_pages (title, slug, content, status, created_at, updated_at, published_at, id, draft_document, published_title, published_slug, published_content, published_document, draft_version, show_title, show_date, published_show_title, published_show_date) SELECT title, slug, content, status, created_at, updated_at, published_at, id, draft_document, published_title, published_slug, published_content, published_document, draft_version, show_title, show_date, published_show_title, published_show_date FROM __temp__content_pages');
        $this->addSql('DROP TABLE __temp__content_pages');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7AC0BAAB3 ON content_pages (published_slug)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7989D9B62 ON content_pages (slug)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7A81968C3 ON content_pages (route_key)');
        // A downgrade retains page content; recognize that page on the next upgrade.
        $this->addSql('UPDATE content_pages SET route_key = ? WHERE slug = ? AND route_key IS NULL', ['blog.index', 'blog']);
        $text = 'Stories, notes, and ideas worth sharing.';
        $document = json_encode([
            'version' => 1, 'type' => 'doc', 'content' => [
                ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => $text]]],
            ],
        ], JSON_THROW_ON_ERROR);
        $now = (new \DateTimeImmutable())->format('Y-m-d H:i:s');
        $columns = [
            'id', 'title', 'slug', 'content', 'draft_document', 'published_title',
            'published_slug', 'published_content', 'published_document', 'status',
            'created_at', 'updated_at', 'published_at', 'draft_version', 'show_title',
            'show_date', 'published_show_title', 'published_show_date', 'route_key',
        ];
        $values = [
            bin2hex(random_bytes(16)), 'Blog', 'blog', $text, $document, 'Blog', 'blog',
            $text, $document, 'published', $now, $now, $now, 1, 1, 0, 1, 0, 'blog.index',
        ];
        $this->addSql(
            'INSERT INTO content_pages ('.implode(', ', $columns).') SELECT '.implode(', ', array_fill(0, count($columns), '?')).' WHERE NOT EXISTS (SELECT 1 FROM content_pages WHERE route_key = ?)',
            [...$values, 'blog.index'],
        );
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('DROP TABLE blog_comments');
        $this->addSql('CREATE TEMPORARY TABLE __temp__content_pages AS SELECT title, slug, content, draft_document, published_title, published_slug, published_content, published_document, show_title, show_date, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id FROM content_pages');
        $this->addSql('DROP TABLE content_pages');
        $this->addSql('CREATE TABLE content_pages (title VARCHAR(200) NOT NULL, slug VARCHAR(160) NOT NULL, content CLOB NOT NULL, draft_document CLOB DEFAULT NULL, published_title VARCHAR(200) DEFAULT NULL, published_slug VARCHAR(160) DEFAULT NULL, published_content CLOB DEFAULT NULL, published_document CLOB DEFAULT NULL, show_title BOOLEAN DEFAULT 1 NOT NULL, show_date BOOLEAN DEFAULT 1 NOT NULL, published_show_title BOOLEAN DEFAULT 1 NOT NULL, published_show_date BOOLEAN DEFAULT 1 NOT NULL, draft_version INTEGER DEFAULT 1 NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, published_at DATETIME DEFAULT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO content_pages (title, slug, content, draft_document, published_title, published_slug, published_content, published_document, show_title, show_date, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id) SELECT title, slug, content, draft_document, published_title, published_slug, published_content, published_document, show_title, show_date, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id FROM __temp__content_pages');
        $this->addSql('DROP TABLE __temp__content_pages');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7989D9B62 ON content_pages (slug)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_CBB7B1A7AC0BAAB3 ON content_pages (published_slug)');
    }
}
