<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261107091501 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add comment publication settings and the durable background message queue.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE blog_comment_settings (require_approval BOOLEAN DEFAULT 1 NOT NULL, version INTEGER DEFAULT 1 NOT NULL, id VARCHAR(20) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE TABLE messenger_messages (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, body CLOB NOT NULL, headers CLOB NOT NULL, queue_name VARCHAR(190) NOT NULL, created_at DATETIME NOT NULL, available_at DATETIME NOT NULL, delivered_at DATETIME DEFAULT NULL)');
        $this->addSql('CREATE INDEX IDX_75EA56E0FB7336F0E3BD61CE16BA31DBBF396750 ON messenger_messages (queue_name, available_at, delivered_at, id)');
    }

    public function down(Schema $schema): void
    {
        $this->abortIf(0 < (int) $this->connection->fetchOne('SELECT COUNT(*) FROM messenger_messages'), 'Drain or archive queued messages before removing the queue schema.');
        $this->addSql('DROP TABLE blog_comment_settings');
        $this->addSql('DROP TABLE messenger_messages');
    }
}
