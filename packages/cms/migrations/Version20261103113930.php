<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261103113930 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Store draft and published sidebar assignments by content kind.';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('ALTER TABLE theme_settings ADD COLUMN sidebar_assignments_by_id CLOB DEFAULT \'[]\' NOT NULL');
        $this->addSql('ALTER TABLE theme_settings ADD COLUMN active_sidebar_assignments CLOB DEFAULT \'[]\' NOT NULL');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TEMPORARY TABLE __temp__theme_settings AS SELECT version, active_id, settings_by_id, active_settings, areas_by_id, active_areas, variations_by_id, active_variations, id FROM theme_settings');
        $this->addSql('DROP TABLE theme_settings');
        $this->addSql('CREATE TABLE theme_settings (version INTEGER DEFAULT 1 NOT NULL, active_id VARCHAR(40) NOT NULL, settings_by_id CLOB NOT NULL, active_settings CLOB NOT NULL, areas_by_id CLOB DEFAULT \'[]\' NOT NULL, active_areas CLOB DEFAULT \'[]\' NOT NULL, variations_by_id CLOB DEFAULT \'[]\' NOT NULL, active_variations CLOB DEFAULT \'[]\' NOT NULL, id VARCHAR(20) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO theme_settings (version, active_id, settings_by_id, active_settings, areas_by_id, active_areas, variations_by_id, active_variations, id) SELECT version, active_id, settings_by_id, active_settings, areas_by_id, active_areas, variations_by_id, active_variations, id FROM __temp__theme_settings');
        $this->addSql('DROP TABLE __temp__theme_settings');
    }
}
