<?php

declare(strict_types=1);

namespace App\Identity\Infrastructure\Persistence;

use App\Identity\Contracts\Event\UserRegistered;
use App\Identity\Contracts\Event\UserUpdated;
use App\Identity\Contracts\Event\UserVerified;
use App\Identity\Domain\User;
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
