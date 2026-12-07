<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Infrastructure\Persistence;

use Cms89\Cms\Identity\Contracts\PublicUsernames;
use Cms89\Cms\Identity\Domain\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(PublicUsernames::class)]
final readonly class DoctrinePublicUsernames implements PublicUsernames
{
    public function __construct(private EntityManagerInterface $em)
    {
    }

    public function forIds(array $ids): array
    {
        if ([] === $ids) {
            return [];
        }
        $rows = $this->em->createQueryBuilder()
            ->select('u.id, u.username')->from(User::class, 'u')
            ->where('u.id IN (:ids)')->setParameter('ids', array_unique($ids))
            ->getQuery()->getArrayResult();

        return array_column($rows, 'username', 'id');
    }
}
