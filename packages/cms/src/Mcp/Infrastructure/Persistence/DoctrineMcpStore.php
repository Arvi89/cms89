<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Infrastructure\Persistence;

use Cms89\Cms\Mcp\Domain\Action;
use Cms89\Cms\Mcp\Domain\Connection;
use Cms89\Cms\Mcp\Domain\McpStore;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(McpStore::class)]
final readonly class DoctrineMcpStore implements McpStore
{
    public function __construct(private EntityManagerInterface $em)
    {
    }

    public function reset(): void
    {
        $this->em->clear();
    }

    public function byId(string $id): ?Connection
    {
        return $this->em->find(Connection::class, $id);
    }

    public function byTokenHash(string $hash): ?Connection
    {
        return $this->em->getRepository(Connection::class)->findOneBy(['tokenHash' => $hash]);
    }

    public function owned(string $ownerId): array
    {
        return $this->em->getRepository(Connection::class)->findBy(['ownerId' => $ownerId], ['createdAt' => 'DESC']);
    }

    public function save(Connection $connection): void
    {
        $this->em->persist($connection);
        $this->em->flush();
    }

    public function action(string $connectionId, string $requestId): ?Action
    {
        return $this->em->getRepository(Action::class)->findOneBy(['connectionId' => $connectionId, 'requestId' => $requestId]);
    }

    public function record(Action $action): void
    {
        $this->em->persist($action);
        $this->em->flush();
    }

    public function recent(string $ownerId): array
    {
        return $this->em->getRepository(Action::class)->findBy(['actorId' => $ownerId], ['createdAt' => 'DESC'], 30);
    }

    public function transaction(callable $action): mixed
    {
        try {
            return $this->em->getConnection()->transactional($action);
        } catch (\Throwable $error) {
            $this->em->clear();
            throw $error;
        }
    }
}
