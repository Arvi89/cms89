<?php

declare(strict_types=1);

namespace Cms89\Cms\History\Infrastructure\Persistence;

use Cms89\Cms\History\Contracts\RevisionRecorder;
use Cms89\Cms\History\Domain\Revision;
use Doctrine\DBAL\ArrayParameterType;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

/** Called within the content repository's transaction, so history and the saved draft commit together. */
#[AsAlias(RevisionRecorder::class)]
final readonly class DoctrineRevisionRecorder implements RevisionRecorder
{
    public function __construct(private Connection $connection)
    {
    }

    public function capture(
        string $type,
        string $id,
        int $version,
        array $snapshot,
        ?string $actorId = null,
        string $status = 'draft',
    ): void {
        $revision = new Revision($type, $id, $version, $snapshot, $status, $actorId);
        $exists = $this->connection->createQueryBuilder()->select('1')->from('history_revisions')
            ->where('type = :type')->andWhere('content_id = :id')->andWhere('content_version = :version')
            ->setParameter('type', $type)->setParameter('id', $id)->setParameter('version', $version)
            ->setMaxResults(1)->executeQuery()->fetchOne();
        if (false !== $exists) {
            return;
        }
        $this->connection->insert('history_revisions', [
            'id' => $revision->id, 'type' => $type, 'content_id' => $id,
            'content_version' => $version, 'snapshot' => json_encode($snapshot, JSON_THROW_ON_ERROR),
            'status' => $status, 'actor_id' => $actorId,
            'created_at' => $revision->createdAt->format('Y-m-d H:i:s'),
        ]);
        $expired = $this->connection->createQueryBuilder()->select('id')->from('history_revisions')
            ->where('type = :type')->andWhere('content_id = :id')
            ->setParameter('type', $type)->setParameter('id', $id)
            ->orderBy('content_version', 'DESC')->setFirstResult(50)
            ->executeQuery()->fetchFirstColumn();
        if ([] !== $expired) {
            $this->connection->createQueryBuilder()->delete('history_revisions')
                ->where('id IN (:ids)')->setParameter('ids', $expired, ArrayParameterType::STRING)->executeStatement();
        }
    }
}
