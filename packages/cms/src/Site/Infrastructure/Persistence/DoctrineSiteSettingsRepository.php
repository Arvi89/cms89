<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Infrastructure\Persistence;

use Cms89\Cms\Site\Contracts\SettingsConflict;
use Cms89\Cms\Site\Domain\SiteSettings;
use Cms89\Cms\Site\Domain\SiteSettingsRepository;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\OptimisticLockException;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(SiteSettingsRepository::class)]
final readonly class DoctrineSiteSettingsRepository implements SiteSettingsRepository
{
    public function __construct(private EntityManagerInterface $em)
    {
    }

    public function get(): ?SiteSettings
    {
        return $this->em->find(SiteSettings::class, 'site');
    }

    public function save(SiteSettings $settings): void
    {
        try {
            $this->em->persist($settings);
            $this->em->flush();
        } catch (OptimisticLockException|UniqueConstraintViolationException) {
            throw new SettingsConflict();
        }
    }
}
