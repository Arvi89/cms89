<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Application;

use Cms89\Cms\Identity\Domain\User;
use Cms89\Cms\Identity\Domain\UserRepository;
use Cms89\Cms\Shared\Error\UserFacingError;

final readonly class CreateAdministrator
{
    public function __construct(private UserRepository $users, private PasswordHasher $hasher)
    {
    }

    /** The first account is named after its email, so screens and bylines never show "Member" or a random username. */
    public function __invoke(string $email, #[\SensitiveParameter] string $password): void
    {
        PasswordRules::validate($password);
        if (null !== $this->users->findByEmail($email)) {
            throw new UserFacingError('An account already uses this email.');
        }
        $name = strstr(strtolower(trim($email)), '@', true) ?: '';
        $username = trim(substr((string) preg_replace('/[^a-z0-9_-]+/', '-', $name), 0, 40), '-_');
        $available = preg_match('/^[a-z0-9][a-z0-9_-]{2,39}$/D', $username) && null === $this->users->findByUsername($username);
        $displayName = ucwords(trim((string) preg_replace('/[^\pL\pN]+/u', ' ', $name))) ?: 'Administrator';

        $this->users->save(new User($email, $this->hasher->hash($password), displayName: mb_substr($displayName, 0, 80), username: $available ? $username : null));
    }
}
