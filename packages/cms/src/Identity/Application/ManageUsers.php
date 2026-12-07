<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Application;

use Cms89\Cms\Identity\Domain\User;
use Cms89\Cms\Identity\Domain\UserRepository;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\Lock\LockFactory;

final readonly class ManageUsers
{
    public function __construct(
        private UserRepository $users,
        private PasswordHasher $hasher,
        private LockFactory $locks,
    ) {
    }

    /** @return list<UserView> */
    public function list(): array
    {
        return array_map($this->view(...), $this->users->all());
    }

    public function get(string $id): UserView
    {
        return $this->view($this->users->find($id) ?? throw new UserNotFound());
    }

    public function create(
        string $email,
        #[\SensitiveParameter] string $password,
        string $role,
        string $displayName = 'Member',
        ?string $username = null,
    ): UserView {
        PasswordRules::validate($password);
        if (null !== $this->users->findByEmail($email)) {
            throw new UserFacingError('An account already uses this email.');
        }
        $user = new User($email, $this->hasher->hash($password), $role, $displayName, username: $username);
        if (null !== $this->users->findByUsername($user->getUsername())) {
            throw new UserFacingError('This username is already taken.');
        }
        $this->users->save($user);

        return $this->view($user);
    }

    public function update(
        string $id,
        string $email,
        string $role,
        bool $active,
        #[\SensitiveParameter] ?string $password,
        string $actorIdentifier,
        int $expectedVersion,
        ?string $displayName = null,
        ?string $username = null,
    ): UserView {
        if (null !== $password) {
            PasswordRules::validate($password);
        }
        $lock = $this->locks->createLock('identity-account-management', 30);
        if (!$lock->acquire()) {
            throw new UserFacingError('Another account update is in progress. Please try again.');
        }
        try {
            // Refresh after acquiring the lock: authentication may have loaded the
            // actor before a concurrent request changed their permissions.
            $actor = $this->users->findByEmail($actorIdentifier);
            if (null === $actor) {
                throw new UserFacingError('Sign in again before managing users.');
            }
            $this->users->refresh($actor);
            if (!$actor->isActive() || 'admin' !== $actor->getRole()) {
                throw new UserFacingError('Only an active administrator can manage users.');
            }
            $user = $this->users->find($id) ?? throw new UserNotFound();
            $this->users->refresh($user);
            if ($user->getVersion() !== $expectedVersion) {
                throw new UserConflict();
            }
            if ($actor->getId() === $user->getId() && (!$active || 'admin' !== $role)) {
                throw new UserFacingError('You cannot deactivate your own account or remove your Administrator role.');
            }
            // Validate the whole edit before changing an entity Doctrine may later flush.
            $proposed = clone $user;
            if (null !== $username) {
                $proposed->setUsername($username);
            }
            if (null !== $displayName) {
                $proposed->setDisplayName($displayName);
            }
            $proposed->revise($email, $role, $active, null === $password ? null : $this->hasher->hash($password));
            $existing = $this->users->findByEmail($proposed->getEmail());
            if (null !== $existing && $existing->getId() !== $user->getId()) {
                throw new UserFacingError('An account already uses this email.');
            }
            if (null !== $username) {
                $existing = $this->users->findByUsername($proposed->getUsername());
                if (null !== $existing && $existing->getId() !== $user->getId()) {
                    throw new UserFacingError('This username is already taken.');
                }
            }
            $user->setUsername($proposed->getUsername());
            $user->setDisplayName($proposed->getDisplayName());
            $user->revise($proposed->getEmail(), $proposed->getRole(), $proposed->isActive(), $proposed->getPasswordHash());
            $this->users->save($user);

            return $this->view($user);
        } finally {
            $lock->release();
        }
    }

    private function view(User $user): UserView
    {
        return new UserView($user->getId(), $user->getEmail(), $user->getRole(), $user->isActive(), $user->getVersion(), $user->getDisplayName(), $user->isEmailVerified(), $user->getUsername());
    }
}
