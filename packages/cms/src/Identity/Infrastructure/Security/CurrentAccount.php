<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Infrastructure\Security;

use Cms89\Cms\Identity\Contracts\CurrentIdentity;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(CurrentIdentity::class)]
final readonly class CurrentAccount implements CurrentIdentity
{
    public function __construct(private Security $security)
    {
    }

    public function displayName(): ?string
    {
        $user = $this->security->getUser();

        return $user instanceof SecurityUser ? $user->getDisplayName() : null;
    }

    public function username(): ?string
    {
        $user = $this->security->getUser();

        return $user instanceof SecurityUser ? $user->getUsername() : null;
    }

    public function email(): ?string
    {
        $user = $this->security->getUser();

        return $user instanceof SecurityUser ? $user->getUserIdentifier() : null;
    }

    public function id(): ?string
    {
        $user = $this->security->getUser();

        return $user instanceof SecurityUser ? $user->getId() : null;
    }
}
