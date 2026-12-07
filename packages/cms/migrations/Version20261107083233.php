<?php

declare(strict_types=1);

namespace Cms89\Cms\Migrations;

use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261107083233 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add unique public usernames while preserving existing accounts.';
    }

    public function up(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TEMPORARY TABLE __temp__identity_users AS SELECT email, password_hash, roles, id, active, version, display_name, email_verified FROM identity_users');
        $this->addSql('DROP TABLE identity_users');
        $this->addSql('CREATE TABLE identity_users (email VARCHAR(180) NOT NULL, password_hash VARCHAR(255) NOT NULL, roles CLOB NOT NULL, id VARCHAR(32) NOT NULL, active BOOLEAN DEFAULT 1 NOT NULL, version INTEGER DEFAULT 1 NOT NULL, display_name VARCHAR(80) DEFAULT \'Member\' NOT NULL, email_verified BOOLEAN DEFAULT 1 NOT NULL, username VARCHAR(40) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO identity_users (email, password_hash, roles, id, active, version, display_name, email_verified, username) SELECT email, password_hash, roles, id, active, version, display_name, email_verified, \'user-\' || id FROM __temp__identity_users');
        $this->addSql('DROP TABLE __temp__identity_users');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_FED8EF19E7927C74 ON identity_users (email)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_FED8EF19F85E0677 ON identity_users (username)');
    }

    public function down(Schema $schema): void
    {
        if (!$this->platform instanceof SQLitePlatform) {
            return; // Other databases get this schema from the baseline migration.
        }
        $this->addSql('CREATE TEMPORARY TABLE __temp__identity_users AS SELECT email, password_hash, display_name, email_verified, roles, active, version, id FROM identity_users');
        $this->addSql('DROP TABLE identity_users');
        $this->addSql('CREATE TABLE identity_users (email VARCHAR(180) NOT NULL, password_hash VARCHAR(255) NOT NULL, display_name VARCHAR(80) DEFAULT \'Member\' NOT NULL, email_verified BOOLEAN DEFAULT 1 NOT NULL, roles CLOB NOT NULL, active BOOLEAN DEFAULT 1 NOT NULL, version INTEGER DEFAULT 1 NOT NULL, id VARCHAR(32) NOT NULL, PRIMARY KEY (id))');
        $this->addSql('INSERT INTO identity_users (email, password_hash, display_name, email_verified, roles, active, version, id) SELECT email, password_hash, display_name, email_verified, roles, active, version, id FROM __temp__identity_users');
        $this->addSql('DROP TABLE __temp__identity_users');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_FED8EF19E7927C74 ON identity_users (email)');
    }
}
