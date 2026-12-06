<?php

declare(strict_types=1);

namespace App\Identity\Infrastructure\Security;

use App\Identity\Contracts\ActiveAccounts;
use App\Identity\Domain\User;
use App\Identity\Domain\UserRepository;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(ActiveAccounts::class)]
final readonly class VerifiedActiveAccounts implements ActiveAccounts
{
    public function __construct(private UserRepository $users)
    {
    }

    public function idByEmail(string $email): ?string
    {
        return $this->eligible($this->users->findByEmail(trim($email)))?->getId();
    }

    public function emailById(string $id): ?string
    {
        return $this->eligible($this->users->find($id))?->getEmail();
    }

    private function eligible(?User $user): ?User
    {
        return null !== $user && $user->isActive() && $user->isEmailVerified() ? $user : null;
    }
}
