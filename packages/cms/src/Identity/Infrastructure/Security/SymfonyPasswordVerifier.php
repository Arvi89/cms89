<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Infrastructure\Security;

use Cms89\Cms\Identity\Application\PasswordVerifier;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\PasswordHasher\Hasher\PasswordHasherFactoryInterface;

#[AsAlias(PasswordVerifier::class)]
final readonly class SymfonyPasswordVerifier implements PasswordVerifier
{
    public function __construct(private PasswordHasherFactoryInterface $hashers)
    {
    }

    public function verify(string $hash, #[\SensitiveParameter] string $password): bool
    {
        return $this->hashers->getPasswordHasher(SecurityUser::class)->verify($hash, $password);
    }
}
