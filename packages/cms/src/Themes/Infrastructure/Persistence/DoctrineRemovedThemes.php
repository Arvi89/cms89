<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Infrastructure\Persistence;

use Cms89\Cms\Themes\Domain\RemovedTheme;
use Cms89\Cms\Themes\Domain\RemovedThemes;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(RemovedThemes::class)]
final readonly class DoctrineRemovedThemes implements RemovedThemes
{
    public function __construct(private EntityManagerInterface $em)
    {
    }

    public function ids(): array
    {
        $ids = $this->em->createQuery('SELECT r.themeId FROM '.RemovedTheme::class.' r ORDER BY r.removedAt, r.themeId')->getSingleColumnResult();

        return array_values(array_map(strval(...), $ids));
    }

    public function add(string $themeId): void
    {
        if (null === $this->em->find(RemovedTheme::class, $themeId)) {
            $this->em->persist(new RemovedTheme($themeId));
            $this->em->flush();
        }
    }

    public function forget(string $themeId): void
    {
        $removed = $this->em->find(RemovedTheme::class, $themeId);
        if (null !== $removed) {
            $this->em->remove($removed);
            $this->em->flush();
        }
    }
}
