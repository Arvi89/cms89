<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Infrastructure\Security;

use Cms89\Cms\Identity\Contracts\IntegrationAccounts;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(IntegrationAccounts::class)]
final readonly class EligibleIntegrationAccounts implements IntegrationAccounts
{
    public function __construct(private Connection $db)
    {
    }

    public function editor(string $id): ?array
    {
        $row = $this->db->fetchAssociative('SELECT id,email,username,version,roles,active,email_verified FROM identity_users WHERE id=?', [$id]);
        if (false === $row || !$row['active'] || !$row['email_verified']) {
            return null;
        }
        $roles = json_decode($row['roles'], true, flags: JSON_THROW_ON_ERROR);
        if (!array_intersect($roles, ['ROLE_ADMIN', 'ROLE_EDITOR'])) {
            return null;
        }

        return ['id' => $row['id'], 'email' => $row['email'], 'username' => $row['username'], 'version' => (int) $row['version']];
    }
}
