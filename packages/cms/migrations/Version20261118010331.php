<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20261118010331 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Index the page and post libraries by modification date and publication status.';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE INDEX blog_library_updated ON blog_posts (updated_at, id)');
        $this->addSql('CREATE INDEX blog_library_status_updated ON blog_posts (status, updated_at, id)');
        $this->addSql('CREATE INDEX content_library_updated ON content_pages (updated_at, id)');
        $this->addSql('CREATE INDEX content_library_status_updated ON content_pages (status, updated_at, id)');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('DROP INDEX blog_library_updated');
        $this->addSql('DROP INDEX blog_library_status_updated');
        $this->addSql('DROP INDEX content_library_updated');
        $this->addSql('DROP INDEX content_library_status_updated');
    }
}
