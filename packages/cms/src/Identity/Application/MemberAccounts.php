<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Application;

use Cms89\Cms\Identity\Contracts\InvitedAccountRegistration;
use Cms89\Cms\Identity\Domain\AccountToken;
use Cms89\Cms\Identity\Domain\AccountTokenRepository;
use Cms89\Cms\Identity\Domain\User;
use Cms89\Cms\Identity\Domain\UserRepository;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\Lock\LockFactory;

#[AsAlias(InvitedAccountRegistration::class)]
final readonly class MemberAccounts implements InvitedAccountRegistration
{
    public function __construct(
        private UserRepository $users,
        private PasswordHasher $hasher,
        private PasswordVerifier $passwords,
        private RegistrationSettings $settings,
        private AccountTokenRepository $tokens,
        private AccountMessages $messages,
        private LockFactory $locks,
    ) {
    }

    public function register(
        string $email,
        string $name,
        #[\SensitiveParameter] string $password,
        ?string $returnPath = null,
        ?string $username = null,
    ): void {
        if (!$this->settings->get()->registrationEnabled) {
            throw new UserFacingError('Public registration is not enabled.');
        }
        $this->registerMember($email, $name, $password, $returnPath, $username, false);
    }

    public function registerInvited(
        string $email,
        string $name,
        #[\SensitiveParameter] string $password,
        string $returnPath,
        string $username,
    ): void {
        $this->registerMember($email, $name, $password, $returnPath, $username, true);
    }

    private function registerMember(
        string $email,
        string $name,
        #[\SensitiveParameter] string $password,
        ?string $returnPath,
        ?string $username,
        bool $invited,
    ): void {
        PasswordRules::validate($password);
        $user = new User($email, $this->hasher->hash($password), 'user', $name, false, $username);
        $lock = $this->locks->createLock('member-register-'.hash('sha256', $user->getEmail()), 30);
        if (!$lock->acquire()) {
            throw new UserFacingError('Please try again in a moment.');
        }
        try {
            $existing = $this->users->findByEmail($email);
            if (null === $existing) {
                if (null !== $this->users->findByUsername($user->getUsername())) {
                    throw new UserFacingError('This username is already taken.');
                }
                $this->users->save($user);
            } elseif ($existing->isActive() && !$existing->isEmailVerified()) {
                if ($invited) {
                    if ('user' !== $existing->getRole()) {
                        throw new UserFacingError('Complete the setup of the existing account before accepting the invitation.');
                    }
                    $taken = $this->users->findByUsername($user->getUsername());
                    if (null !== $taken && $taken->getId() !== $existing->getId()) {
                        throw new UserFacingError('This username is already taken.');
                    }
                    $existing->setUsername($user->getUsername());
                    $existing->setDisplayName($user->getDisplayName());
                    $existing->changePassword($user->getPasswordHash());
                    $this->users->save($existing);
                }
                $user = $existing;
            } else {
                if ($invited && !$existing->isActive()) {
                    throw new UserFacingError('This account is disabled. Contact the site administrator to reactivate it before accepting the invitation.');
                }
                if ($invited) {
                    throw new UserFacingError('Sign in with the invited address to accept the invitation.');
                }

                return;
            }
            $this->sendVerification($user, $returnPath);
        } finally {
            $lock->release();
        }
    }

    public function requestVerification(string $email, ?string $returnPath = null): void
    {
        $user = $this->users->findByEmail($email);
        if (null !== $user && $user->isActive() && !$user->isEmailVerified()) {
            $this->sendVerification($user, $returnPath);
        }
    }

    public function verify(string $token): void
    {
        [$id, $hash] = $this->parse($token);
        if (!$this->tokens->consume($id, $hash, 'verify', new \DateTimeImmutable(), static fn (User $user) => $user->verifyEmail())) {
            throw new UserFacingError('This verification link is invalid or expired. Request a new one.');
        }
    }

    public function requestPasswordReset(string $email): void
    {
        $user = $this->users->findByEmail($email);
        if (null === $user || !$user->isActive() || !$user->isEmailVerified()) {
            return;
        }
        $token = $this->issue($user, 'reset', '+1 hour');
        $this->messages->passwordReset($user->getEmail(), $user->getDisplayName(), $token);
    }

    public function resetPassword(string $token, #[\SensitiveParameter] string $password): void
    {
        PasswordRules::validate($password);
        [$id, $hash] = $this->parse($token);
        $newHash = $this->hasher->hash($password);
        if (!$this->tokens->consume($id, $hash, 'reset', new \DateTimeImmutable(), static fn (User $user) => $user->changePassword($newHash))) {
            throw new UserFacingError('This password reset link is invalid or expired. Request a new one.');
        }
    }

    public function profile(string $id): UserView
    {
        $user = $this->users->find($id) ?? throw new UserNotFound();

        return new UserView($user->getId(), $user->getEmail(), $user->getRole(), $user->isActive(), $user->getVersion(), $user->getDisplayName(), $user->isEmailVerified(), $user->getUsername());
    }

    public function updateProfile(
        string $id,
        string $name,
        int $version,
        #[\SensitiveParameter] ?string $password,
        #[\SensitiveParameter] string $currentPassword,
        ?string $username = null,
    ): void {
        $user = $this->users->find($id) ?? throw new UserNotFound();
        $this->users->refresh($user);
        if (!$user->isActive() || !$user->isEmailVerified() || $user->getVersion() !== $version) {
            throw new UserConflict();
        }
        if (null !== $password) {
            PasswordRules::validate($password);
            if (!$this->passwords->verify($user->getPasswordHash(), $currentPassword)) {
                throw new UserFacingError('The current password is incorrect.');
            }
        }
        // A rejected profile must not leave pending changes for an unrelated flush.
        $proposed = clone $user;
        if (null !== $username) {
            $proposed->setUsername($username);
        }
        $proposed->setDisplayName($name);
        if (null !== $password) {
            $proposed->changePassword($this->hasher->hash($password));
        }
        if (null !== $username) {
            $existing = $this->users->findByUsername($proposed->getUsername());
            if (null !== $existing && $existing->getId() !== $user->getId()) {
                throw new UserFacingError('This username is already taken.');
            }
        }
        $user->setUsername($proposed->getUsername());
        $user->setDisplayName($proposed->getDisplayName());
        $user->changePassword($proposed->getPasswordHash());
        $this->users->save($user);
    }

    private function sendVerification(User $user, ?string $returnPath): void
    {
        $token = $this->issue($user, 'verify', '+24 hours');
        $this->messages->verification($user->getEmail(), $user->getDisplayName(), $token, $returnPath);
    }

    private function issue(User $user, string $purpose, string $interval): string
    {
        $id = bin2hex(random_bytes(16));
        $secret = bin2hex(random_bytes(32));
        $this->tokens->issue(new AccountToken($id, hash('sha256', $secret), $user, $purpose, new \DateTimeImmutable($interval)));

        return $id.'.'.$secret;
    }

    /** @return array{string, string} */
    private function parse(string $token): array
    {
        if (!preg_match('/^([a-f0-9]{32})\.([a-f0-9]{64})$/D', $token, $matches)) {
            throw new UserFacingError('This account link is invalid or expired. Request a new one.');
        }

        return [$matches[1], hash('sha256', $matches[2])];
    }
}
