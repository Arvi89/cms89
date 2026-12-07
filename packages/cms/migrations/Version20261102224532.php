<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261102224532 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add post featured images and turn the implicit blog archive into a document block';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('ALTER TABLE blog_posts ADD COLUMN featured_image CLOB DEFAULT NULL');
        $this->addSql('ALTER TABLE blog_posts ADD COLUMN published_featured_image CLOB DEFAULT NULL');
        foreach ($this->connection->fetchAllAssociative("SELECT id, content, published_content, draft_document, published_document, status FROM content_pages WHERE route_key = 'blog.index'") as $row) {
            $changes = [];
            foreach (['draft_document' => 'content', 'published_document' => 'published_content'] as $field => $textField) {
                if (null === $row[$field] && 'published_document' === $field && 'published' !== $row['status']) {
                    continue;
                }
                $document = null === $row[$field]
                    ? $this->plainDocument($row[$textField] ?? '')
                    : json_decode($row[$field], true, flags: JSON_THROW_ON_ERROR);
                $document['content'] ??= [];
                if (array_any($document['content'], static fn (array $node): bool => 'dynamicBlock' === ($node['type'] ?? null) && 'blog.posts' === ($node['attrs']['name'] ?? null))) {
                    continue;
                }
                $document['content'][] = [
                    'type' => 'dynamicBlock',
                    'attrs' => ['name' => 'blog.posts', 'settings' => [
                        'layout' => 'list', 'columns' => 3, 'pageSize' => 10,
                        'showImage' => true, 'showExcerpt' => true, 'showDate' => true,
                    ]],
                ];
                $changes[$field] = json_encode($document, JSON_THROW_ON_ERROR);
            }
            if ([] !== $changes) {
                $assignments = array_map(static fn (string $field): string => $field.' = ?', array_keys($changes));
                $this->addSql('UPDATE content_pages SET '.implode(', ', $assignments).', draft_version = draft_version + 1 WHERE id = ?', [...array_values($changes), $row['id']]);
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
        $this->addSql('CREATE TEMPORARY TABLE __temp__blog_posts AS SELECT title, slug, document, text, excerpt, show_title, show_date, published_title, published_slug, published_document, published_text, published_excerpt, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id FROM blog_posts');
        $this->addSql('DROP TABLE blog_posts');
        $this->addSql('CREATE TABLE blog_posts (title VARCHAR(200) NOT NULL, slug VARCHAR(160) NOT NULL, document CLOB NOT NULL, text CLOB NOT NULL, excerpt VARCHAR(500) NOT NULL, show_title BOOLEAN NOT NULL, show_date BOOLEAN NOT NULL, published_title VARCHAR(200) DEFAULT NULL, published_slug VARCHAR(160) DEFAULT NULL, published_document CLOB DEFAULT NULL, published_text CLOB DEFAULT NULL, published_excerpt VARCHAR(500) DEFAULT NULL, published_show_title BOOLEAN NOT NULL, published_show_date BOOLEAN NOT NULL, draft_version INTEGER DEFAULT 1 NOT NULL, status VARCHAR(20) NOT NULL, created_at DATETIME NOT NULL, updated_at DATETIME NOT NULL, published_at DATETIME DEFAULT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO blog_posts (title, slug, document, text, excerpt, show_title, show_date, published_title, published_slug, published_document, published_text, published_excerpt, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id) SELECT title, slug, document, text, excerpt, show_title, show_date, published_title, published_slug, published_document, published_text, published_excerpt, published_show_title, published_show_date, draft_version, status, created_at, updated_at, published_at, id FROM __temp__blog_posts');
        $this->addSql('DROP TABLE __temp__blog_posts');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_78B2F932989D9B62 ON blog_posts (slug)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_78B2F932AC0BAAB3 ON blog_posts (published_slug)');
        $this->addSql('CREATE INDEX blog_published_date ON blog_posts (status, published_at, id)');
    }
}
