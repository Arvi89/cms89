<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Domain;

use Cms89\Cms\Shared\Error\UserFacingError;

final class User
{
    private string $id;
    private string $email;
    private string $username;
    private string $passwordHash;
    /** @var list<string> */
    private array $roles;
    private bool $active = true;
    private int $version = 1;
    private string $displayName = 'Member';
    private bool $emailVerified = true;

    public function __construct(
        string $email,
        string $passwordHash,
        string $role = 'admin',
        string $displayName = 'Member',
        bool $emailVerified = true,
        ?string $username = null,
    ) {
        $this->id = bin2hex(random_bytes(16));
        $this->revise($email, $role, true, $passwordHash);
        $this->setDisplayName($displayName);
        $this->setUsername($username ?? 'user-'.$this->id);
        $this->emailVerified = $emailVerified;
    }

    public function revise(string $email, string $role, bool $active, ?string $passwordHash = null): void
    {
        $email = strtolower(trim($email));
        if (strlen($email) > 180 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new UserFacingError('Enter a valid email address of up to 180 characters.');
        }
        if (!in_array($role, ['admin', 'editor', 'user'], true)) {
            throw new UserFacingError('Choose User, Editor, or Administrator.');
        }
        if (null !== $passwordHash && '' === $passwordHash) {
            throw new UserFacingError('A password hash is required.');
        }
        $this->email = $email;
        $this->roles = [match ($role) {
            'admin' => 'ROLE_ADMIN',
            'editor' => 'ROLE_EDITOR',
            default => 'ROLE_USER',
        }];
        $this->active = $active;
        if (null !== $passwordHash) {
            $this->passwordHash = $passwordHash;
        }
    }

    public function setDisplayName(string $name): void
    {
        $name = trim($name);
        if ('' === $name || mb_strlen($name) > 80 || preg_match('/[\x00-\x1f\x7f]/u', $name)) {
            throw new UserFacingError('Use a public display name between 1 and 80 characters.');
        }
        $this->displayName = $name;
    }

    public function setUsername(string $username): void
    {
        $username = strtolower(trim($username));
        if (!preg_match('/^[a-z0-9][a-z0-9_-]{2,39}$/D', $username)) {
            throw new UserFacingError('Use a username of 3 to 40 letters, numbers, underscores or hyphens, starting with a letter or number.');
        }
        $this->username = $username;
    }

    public function getUsername(): string
    {
        return $this->username;
    }

    public function getDisplayName(): string
    {
        return $this->displayName;
    }

    public function isEmailVerified(): bool
    {
        return $this->emailVerified;
    }

    public function verifyEmail(): void
    {
        $this->emailVerified = true;
    }

    public function changePassword(string $hash): void
    {
        if ('' === $hash) {
            throw new UserFacingError('A password hash is required.');
        }
        $this->passwordHash = $hash;
    }

    public function getId(): string
    {
        return $this->id;
    }

    public function getEmail(): string
    {
        return $this->email;
    }

    public function getPasswordHash(): string
    {
        return $this->passwordHash;
    }

    /** @return list<string> */
    public function getRoles(): array
    {
        return $this->roles;
    }

    public function getRole(): string
    {
        return match (true) {
            in_array('ROLE_ADMIN', $this->roles, true) => 'admin',
            in_array('ROLE_EDITOR', $this->roles, true) => 'editor',
            default => 'user',
        };
    }

    public function isActive(): bool
    {
        return $this->active;
    }

    public function getVersion(): int
    {
        return $this->version;
    }
}
