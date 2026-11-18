<?php

declare(strict_types=1);

namespace App\Identity\Infrastructure\Persistence;

use App\Identity\Application\UserConflict;
use App\Identity\Domain\AccountSettings;
use App\Identity\Domain\AccountSettingsRepository;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\OptimisticLockException;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(AccountSettingsRepository::class)]
final readonly class DoctrineAccountSettingsRepository implements AccountSettingsRepository
{
    public function __construct(private EntityManagerInterface $em)
    {
    }

    public function get(): ?AccountSettings
    {
        return $this->em->find(AccountSettings::class, 'accounts');
    }

    public function save(AccountSettings $settings): void
    {
        try {
            $this->em->persist($settings);
            $this->em->flush();
        } catch (UniqueConstraintViolationException|OptimisticLockException) {
            throw new UserConflict();
        }
    }
}
