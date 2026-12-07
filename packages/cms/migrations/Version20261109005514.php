<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20261109005514 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add scheduled publications and expiring draft previews';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE publishing_previews (id VARCHAR(32) NOT NULL, content_type VARCHAR(20) NOT NULL, content_id VARCHAR(32) NOT NULL, title VARCHAR(200) NOT NULL, source_version INTEGER NOT NULL, snapshot CLOB NOT NULL, expires_at DATETIME NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE UNIQUE INDEX publishing_content_preview ON publishing_previews (content_type, content_id)');
        $this->addSql('CREATE TABLE publishing_schedules (id VARCHAR(32) NOT NULL, version INTEGER DEFAULT 1 NOT NULL, status VARCHAR(20) NOT NULL, error CLOB DEFAULT NULL, content_type VARCHAR(20) NOT NULL, content_id VARCHAR(32) NOT NULL, title VARCHAR(200) NOT NULL, source_version INTEGER NOT NULL, snapshot CLOB NOT NULL, scheduled_at DATETIME NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE INDEX publishing_due ON publishing_schedules (status, scheduled_at)');
        $this->addSql('CREATE UNIQUE INDEX publishing_content_schedule ON publishing_schedules (content_type, content_id)');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('DROP TABLE publishing_previews');
        $this->addSql('DROP TABLE publishing_schedules');
    }
}
