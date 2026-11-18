<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261104161911 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add persistent plugin enablement and settings.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE plugin_states (version INTEGER DEFAULT 1 NOT NULL, enabled BOOLEAN NOT NULL, settings CLOB NOT NULL, id VARCHAR(80) NOT NULL, PRIMARY KEY (id))');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE plugin_states');
    }
}
