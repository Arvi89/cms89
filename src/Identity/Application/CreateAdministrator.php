<?php

declare(strict_types=1);

namespace App\Identity\Application;

use App\Identity\Domain\User;
use App\Identity\Domain\UserRepository;
use App\Shared\Error\UserFacingError;

final readonly class CreateAdministrator
{
    public function __construct(private UserRepository $users, private PasswordHasher $hasher)
    {
    }

    public function __invoke(string $email, #[\SensitiveParameter] string $password): void
    {
        PasswordRules::validate($password);
        if (null !== $this->users->findByEmail($email)) {
            throw new UserFacingError('An account already uses this email.');
        }
        $this->users->save(new User($email, $this->hasher->hash($password)));
    }
}
