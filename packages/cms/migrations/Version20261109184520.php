<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20261109184520 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add scoped per-user MCP connections and draft-operation receipts.';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE mcp_actions (id VARCHAR(32) NOT NULL, connection_id VARCHAR(32) NOT NULL, actor_id VARCHAR(32) NOT NULL, request_id VARCHAR(80) NOT NULL, input_hash VARCHAR(64) NOT NULL, tool VARCHAR(50) NOT NULL, result CLOB NOT NULL, created_at DATETIME NOT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE INDEX mcp_action_connection ON mcp_actions (connection_id, created_at)');
        $this->addSql('CREATE UNIQUE INDEX mcp_action_request ON mcp_actions (connection_id, request_id)');
        $this->addSql('CREATE TABLE mcp_connections (id VARCHAR(32) NOT NULL, owner_id VARCHAR(32) NOT NULL, owner_version INTEGER NOT NULL, name VARCHAR(100) NOT NULL, token_hash VARCHAR(64) NOT NULL, site_url VARCHAR(512) NOT NULL, scopes CLOB NOT NULL, created_at DATETIME NOT NULL, expires_at DATETIME NOT NULL, last_used_at DATETIME DEFAULT NULL, revoked_at DATETIME DEFAULT NULL, PRIMARY KEY (id))');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_B9356AFAB3BC57DA ON mcp_connections (token_hash)');
        $this->addSql('CREATE INDEX mcp_connection_owner ON mcp_connections (owner_id, created_at)');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('DROP TABLE mcp_actions');
        $this->addSql('DROP TABLE mcp_connections');
    }
}
