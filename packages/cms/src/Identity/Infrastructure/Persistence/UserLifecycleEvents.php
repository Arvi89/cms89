<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Infrastructure\Persistence;

use Cms89\Cms\Identity\Contracts\Event\UserRegistered;
use Cms89\Cms\Identity\Contracts\Event\UserUpdated;
use Cms89\Cms\Identity\Contracts\Event\UserVerified;
use Cms89\Cms\Identity\Domain\User;
use Symfony\Contracts\EventDispatcher\EventDispatcherInterface;

/** Internal adapter for both account saves and token-driven changes. */
final class UserLifecycleEvents
{
    public static function dispatch(?EventDispatcherInterface $events, User $user, array $original): void
    {
        if (null === $events) {
            return;
        }
        if ([] === $original) {
            $events->dispatch(new UserRegistered($user->getId(), $user->getVersion(), $user->getUsername()));

            return;
        }
        $fields = [
            'email' => $user->getEmail(), 'username' => $user->getUsername(),
            'displayName' => $user->getDisplayName(), 'passwordHash' => $user->getPasswordHash(),
            'roles' => $user->getRoles(), 'active' => $user->isActive(),
            'emailVerified' => $user->isEmailVerified(),
        ];
        $changed = [];
        foreach ($fields as $name => $value) {
            if (($original[$name] ?? null) !== $value) {
                $changed[] = 'passwordHash' === $name ? 'password' : $name;
            }
        }
        if ([] !== $changed) {
            $events->dispatch(new UserUpdated($user->getId(), $user->getVersion(), $changed));
        }
        if (!($original['emailVerified'] ?? false) && $user->isEmailVerified()) {
            $events->dispatch(new UserVerified($user->getId(), $user->getVersion()));
        }
    }
}
