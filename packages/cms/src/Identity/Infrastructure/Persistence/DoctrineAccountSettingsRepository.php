<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Infrastructure\Persistence;

use Cms89\Cms\Identity\Application\UserConflict;
use Cms89\Cms\Identity\Domain\AccountSettings;
use Cms89\Cms\Identity\Domain\AccountSettingsRepository;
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
