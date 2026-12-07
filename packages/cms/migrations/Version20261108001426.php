<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20261108001426 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add configurable core comment flood protection.';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('ALTER TABLE blog_comment_settings ADD COLUMN cooldown_seconds INTEGER DEFAULT 10 NOT NULL');
        $this->addSql('ALTER TABLE blog_comment_settings ADD COLUMN minute_limit INTEGER DEFAULT 5 NOT NULL');
        $this->addSql('ALTER TABLE blog_comment_settings ADD COLUMN hourly_limit INTEGER DEFAULT 30 NOT NULL');
        $this->addSql('ALTER TABLE blog_comment_settings ADD COLUMN ip_minute_limit INTEGER DEFAULT 60 NOT NULL');
        $this->addSql('ALTER TABLE blog_comment_settings ADD COLUMN ip_hourly_limit INTEGER DEFAULT 300 NOT NULL');
        $this->addSql('ALTER TABLE blog_comment_settings ADD COLUMN duplicate_window_seconds INTEGER DEFAULT 600 NOT NULL');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TEMPORARY TABLE __temp__blog_comment_settings AS SELECT require_approval, version, id FROM blog_comment_settings');
        $this->addSql('DROP TABLE blog_comment_settings');
        $this->addSql('CREATE TABLE blog_comment_settings (require_approval BOOLEAN DEFAULT 1 NOT NULL, version INTEGER DEFAULT 1 NOT NULL, id VARCHAR(20) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO blog_comment_settings (require_approval, version, id) SELECT require_approval, version, id FROM __temp__blog_comment_settings');
        $this->addSql('DROP TABLE __temp__blog_comment_settings');
    }
}
