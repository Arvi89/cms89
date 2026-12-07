<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Infrastructure\Persistence;

use Cms89\Cms\Plugins\Contracts\PluginConflict;
use Cms89\Cms\Plugins\Domain\PluginState;
use Cms89\Cms\Plugins\Domain\PluginStateRepository;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\OptimisticLockException;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(PluginStateRepository::class)]
final readonly class DoctrinePluginStateRepository implements PluginStateRepository
{
    public function __construct(private EntityManagerInterface $em)
    {
    }

    public function find(string $id): ?PluginState
    {
        $state = $this->em->find(PluginState::class, $id);
        if (null !== $state) {
            // A manager operation may acquire its lock after an earlier read.
            $this->em->refresh($state);
        }

        return $state;
    }

    public function save(PluginState $state): void
    {
        try {
            $this->em->persist($state);
            $this->em->flush();
        } catch (OptimisticLockException|UniqueConstraintViolationException) {
            throw new PluginConflict();
        }
    }
}
