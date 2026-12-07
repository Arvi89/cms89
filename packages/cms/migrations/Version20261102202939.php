<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261102202939 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Index draft and published page image references for targeted media queries.';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TABLE content_media_references (draft BOOLEAN NOT NULL, published BOOLEAN NOT NULL, page_id VARCHAR(32) NOT NULL, asset_id VARCHAR(69) NOT NULL, PRIMARY KEY (page_id, asset_id))');
        $this->addSql('CREATE INDEX content_media_asset ON content_media_references (asset_id, published)');
    }

    public function postUp(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        foreach ($this->connection->iterateAssociative('SELECT id, status, draft_document, published_document FROM content_pages') as $page) {
            $draft = $this->imageIds($page['draft_document']);
            $published = 'published' === $page['status'] ? $this->imageIds($page['published_document']) : [];
            foreach (array_unique([...$draft, ...$published]) as $assetId) {
                $this->connection->insert('content_media_references', [
                    'page_id' => $page['id'],
                    'asset_id' => $assetId,
                    'draft' => (int) in_array($assetId, $draft, true),
                    'published' => (int) in_array($assetId, $published, true),
                ]);
            }
        }
    }

    /** @return list<string> */
    private function imageIds(?string $document): array
    {
        if (null === $document) {
            return [];
        }
        $images = [];
        $visit = static function (array $node) use (&$visit, &$images): void {
            $source = $node['attrs']['src'] ?? '';
            if ('image' === ($node['type'] ?? null) && is_string($source)
                && preg_match('~^/media/images/([a-f0-9]{64}\\.(?:jpg|png|webp))$~D', $source, $matches)) {
                $images[$matches[1]] = true;
            }
            foreach ($node['content'] ?? [] as $child) {
                $visit($child);
            }
        };
        $visit(json_decode($document, true, flags: JSON_THROW_ON_ERROR));

        return array_keys($images);
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('DROP TABLE content_media_references');
    }
}
