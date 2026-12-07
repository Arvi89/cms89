<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\AbstractMySQLPlatform;
use Doctrine\DBAL\Platforms\PostgreSQLPlatform;
use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * AI apps can connect by having the editor sign in (OAuth): the apps that registered,
 * the one-time codes they collect, and the refreshable tokens of their connections.
 */
final class Version20261208120000 extends AbstractMigration
{
    private const array SQL = [
        SQLitePlatform::class => [
            'CREATE TABLE mcp_clients (id VARCHAR(32) NOT NULL, name VARCHAR(100) NOT NULL, redirect_uris CLOB NOT NULL, created_at DATETIME NOT NULL, authorized_at DATETIME DEFAULT NULL, PRIMARY KEY (id))',
            'CREATE TABLE mcp_authorization_codes (hash VARCHAR(64) NOT NULL, client_id VARCHAR(32) NOT NULL, owner_id VARCHAR(32) NOT NULL, redirect_uri VARCHAR(2000) NOT NULL, challenge VARCHAR(43) NOT NULL, scopes CLOB NOT NULL, days INTEGER NOT NULL, site_url VARCHAR(512) NOT NULL, created_at DATETIME NOT NULL, expires_at DATETIME NOT NULL, used_at DATETIME DEFAULT NULL, connection_id VARCHAR(32) DEFAULT NULL, PRIMARY KEY (hash))',
            'ALTER TABLE mcp_connections ADD COLUMN client_id VARCHAR(32) DEFAULT NULL',
            'ALTER TABLE mcp_connections ADD COLUMN refresh_hash VARCHAR(64) DEFAULT NULL',
            'ALTER TABLE mcp_connections ADD COLUMN token_expires_at DATETIME DEFAULT NULL',
            'CREATE UNIQUE INDEX mcp_connection_refresh ON mcp_connections (refresh_hash)',
        ],
        PostgreSQLPlatform::class => [
            'CREATE TABLE mcp_clients (id VARCHAR(32) NOT NULL, name VARCHAR(100) NOT NULL, redirect_uris JSON NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, authorized_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL, PRIMARY KEY (id))',
            'CREATE TABLE mcp_authorization_codes (hash VARCHAR(64) NOT NULL, client_id VARCHAR(32) NOT NULL, owner_id VARCHAR(32) NOT NULL, redirect_uri VARCHAR(2000) NOT NULL, challenge VARCHAR(43) NOT NULL, scopes JSON NOT NULL, days INT NOT NULL, site_url VARCHAR(512) NOT NULL, created_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, expires_at TIMESTAMP(0) WITHOUT TIME ZONE NOT NULL, used_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL, connection_id VARCHAR(32) DEFAULT NULL, PRIMARY KEY (hash))',
            'ALTER TABLE mcp_connections ADD client_id VARCHAR(32) DEFAULT NULL',
            'ALTER TABLE mcp_connections ADD refresh_hash VARCHAR(64) DEFAULT NULL',
            'ALTER TABLE mcp_connections ADD token_expires_at TIMESTAMP(0) WITHOUT TIME ZONE DEFAULT NULL',
            'CREATE UNIQUE INDEX mcp_connection_refresh ON mcp_connections (refresh_hash)',
        ],
        AbstractMySQLPlatform::class => [
            'CREATE TABLE mcp_clients (id VARCHAR(32) NOT NULL, name VARCHAR(100) NOT NULL, redirect_uris JSON NOT NULL, created_at DATETIME NOT NULL, authorized_at DATETIME DEFAULT NULL, PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`',
            'CREATE TABLE mcp_authorization_codes (hash VARCHAR(64) NOT NULL, client_id VARCHAR(32) NOT NULL, owner_id VARCHAR(32) NOT NULL, redirect_uri VARCHAR(2000) NOT NULL, challenge VARCHAR(43) NOT NULL, scopes JSON NOT NULL, days INT NOT NULL, site_url VARCHAR(512) NOT NULL, created_at DATETIME NOT NULL, expires_at DATETIME NOT NULL, used_at DATETIME DEFAULT NULL, connection_id VARCHAR(32) DEFAULT NULL, PRIMARY KEY (hash)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci`',
            'ALTER TABLE mcp_connections ADD client_id VARCHAR(32) DEFAULT NULL, ADD refresh_hash VARCHAR(64) DEFAULT NULL, ADD token_expires_at DATETIME DEFAULT NULL',
            'CREATE UNIQUE INDEX mcp_connection_refresh ON mcp_connections (refresh_hash)',
        ],
    ];

    public function getDescription(): string
    {
        return 'Let AI apps connect by signing in: OAuth clients, authorization codes and refreshable connection tokens';
    }

    public function up(Schema $schema): void
    {
        foreach (self::SQL as $platform => $statements) {
            if ($this->platform instanceof $platform) {
                foreach ($statements as $sql) {
                    $this->addSql($sql);
                }

                return;
            }
        }
        $this->abortIf(true, 'CMS89 supports SQLite, PostgreSQL and MySQL.');
    }

    public function down(Schema $schema): void
    {
        // Apps that signed in lose their connections; copied tokens keep working.
        $this->addSql('DELETE FROM mcp_connections WHERE client_id IS NOT NULL');
        $this->addSql($this->platform instanceof AbstractMySQLPlatform ? 'DROP INDEX mcp_connection_refresh ON mcp_connections' : 'DROP INDEX mcp_connection_refresh');
        foreach (['client_id', 'refresh_hash', 'token_expires_at'] as $column) {
            $this->addSql('ALTER TABLE mcp_connections DROP COLUMN '.$column);
        }
        $this->addSql('DROP TABLE mcp_authorization_codes');
        $this->addSql('DROP TABLE mcp_clients');
    }

    public function isTransactional(): bool
    {
        // MySQL commits schema changes on its own.
        return !$this->platform instanceof AbstractMySQLPlatform;
    }
}
