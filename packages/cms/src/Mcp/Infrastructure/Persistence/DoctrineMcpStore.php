<?php

declare(strict_types=1);

namespace Cms89\Cms\Mcp\Infrastructure\Persistence;

use Cms89\Cms\Mcp\Domain\Action;
use Cms89\Cms\Mcp\Domain\AuthorizationCode;
use Cms89\Cms\Mcp\Domain\Client;
use Cms89\Cms\Mcp\Domain\Connection;
use Cms89\Cms\Mcp\Domain\McpStore;
use Doctrine\DBAL\Types\Types;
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

    public function byRefreshHash(string $hash): ?Connection
    {
        return $this->em->getRepository(Connection::class)->findOneBy(['refreshHash' => $hash]);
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

    public function saveRenewal(Connection $connection, string $previousRefreshHash): bool
    {
        $saved = $this->em->createQueryBuilder()
            ->update(Connection::class, 'c')
            ->set('c.tokenHash', ':token')
            ->set('c.refreshHash', ':refresh')
            ->set('c.tokenExpiresAt', ':expires')
            ->set('c.expiresAt', ':ends')
            ->where('c.id = :id')
            ->andWhere('c.refreshHash = :previous')
            ->setParameter('token', $connection->tokenHash)
            ->setParameter('refresh', $connection->refreshHash)
            ->setParameter('expires', $connection->tokenExpiresAt, Types::DATETIME_IMMUTABLE)
            ->setParameter('ends', $connection->expiresAt, Types::DATETIME_IMMUTABLE)
            ->setParameter('id', $connection->id)
            ->setParameter('previous', $previousRefreshHash)
            ->getQuery()
            ->execute();
        // The entity already holds the new values; forget it so the next read comes from the database.
        $this->em->detach($connection);

        return 1 === $saved;
    }

    public function client(string $id): ?Client
    {
        return $this->em->find(Client::class, $id);
    }

    public function saveClient(Client $client): void
    {
        $this->em->persist($client);
        $this->em->flush();
    }

    public function forgetUnusedClients(\DateTimeImmutable $before): void
    {
        $this->em->createQueryBuilder()
            ->delete(Client::class, 'c')
            ->where('c.authorizedAt IS NULL')
            ->andWhere('c.createdAt < :before')
            ->setParameter('before', $before, Types::DATETIME_IMMUTABLE)
            ->getQuery()
            ->execute();
    }

    public function code(string $hash): ?AuthorizationCode
    {
        return $this->em->find(AuthorizationCode::class, $hash);
    }

    public function saveCode(AuthorizationCode $code): void
    {
        $this->em->persist($code);
        $this->em->flush();
    }

    public function forgetCodes(\DateTimeImmutable $before): void
    {
        $this->em->createQueryBuilder()
            ->delete(AuthorizationCode::class, 'c')
            ->where('c.expiresAt < :before')
            ->setParameter('before', $before, Types::DATETIME_IMMUTABLE)
            ->getQuery()
            ->execute();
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
