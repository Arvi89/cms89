<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Infrastructure\Security;

use Cms89\Cms\Identity\Domain\UserRepository;
use Symfony\Component\Security\Core\Exception\UnsupportedUserException;
use Symfony\Component\Security\Core\Exception\UserNotFoundException;
use Symfony\Component\Security\Core\User\UserInterface;
use Symfony\Component\Security\Core\User\UserProviderInterface;

/** @implements UserProviderInterface<SecurityUser> */
final readonly class UserProvider implements UserProviderInterface
{
    public function __construct(private UserRepository $users)
    {
    }

    public function loadUserByIdentifier(string $identifier): SecurityUser
    {
        $user = $this->users->findByEmail($identifier);
        if (null === $user || !$user->isActive() || !$user->isEmailVerified()) {
            $exception = new UserNotFoundException();
            $exception->setUserIdentifier($identifier);
            throw $exception;
        }

        return new SecurityUser($user);
    }

    public function refreshUser(UserInterface $user): SecurityUser
    {
        if (!$user instanceof SecurityUser) {
            throw new UnsupportedUserException();
        }

        $current = $this->users->find($user->getId());
        if (null === $current || !$current->isActive() || !$current->isEmailVerified()) {
            $exception = new UserNotFoundException();
            $exception->setUserIdentifier($user->getUserIdentifier());
            throw $exception;
        }

        return new SecurityUser($current);
    }

    public function supportsClass(string $class): bool
    {
        return SecurityUser::class === $class;
    }
}
