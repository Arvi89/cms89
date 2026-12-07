<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\Infrastructure\Persistence;

use Cms89\Cms\Ai\Contracts\AiSettingsChanged;
use Cms89\Cms\Ai\Domain\ProviderSettings;
use Cms89\Cms\Ai\Domain\ProviderSettingsRepository;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\OptimisticLockException;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(ProviderSettingsRepository::class)]
final readonly class DoctrineProviderSettingsRepository implements ProviderSettingsRepository
{
    public function __construct(private EntityManagerInterface $em)
    {
    }

    public function get(): ?ProviderSettings
    {
        $settings = $this->em->find(ProviderSettings::class, 'ai');
        // Workers and long requests keep entities; a key check must compare with what is saved now.
        if (null !== $settings) {
            $this->em->refresh($settings);
        }

        return $settings;
    }

    public function save(ProviderSettings $settings): void
    {
        try {
            $this->em->persist($settings);
            $this->em->flush();
        } catch (OptimisticLockException|UniqueConstraintViolationException) {
            throw new AiSettingsChanged();
        }
    }
}
