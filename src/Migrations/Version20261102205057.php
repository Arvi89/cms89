<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261102205057 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Store the selected homepage and versioned primary navigation.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE site_settings (version INTEGER DEFAULT 1 NOT NULL, homepage_id VARCHAR(32) DEFAULT NULL, items CLOB NOT NULL, id VARCHAR(20) NOT NULL, PRIMARY KEY (id))');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE site_settings');
    }
}
