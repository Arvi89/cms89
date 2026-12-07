<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\Infrastructure\Persistence;

use Cms89\Cms\Publishing\Domain\DraftPreview;
use Cms89\Cms\Publishing\Domain\PublicationRepository;
use Cms89\Cms\Publishing\Domain\PublicationStatus;
use Cms89\Cms\Publishing\Domain\ScheduledPublication;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Query;
use Doctrine\Persistence\ManagerRegistry;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(PublicationRepository::class)]
final readonly class DoctrinePublications implements PublicationRepository
{
    public function __construct(private EntityManagerInterface $em, private ManagerRegistry $doctrine)
    {
    }

    public function schedule(string $type, string $id): ?ScheduledPublication
    {
        return $this->em->createQueryBuilder()
            ->select('s')->from(ScheduledPublication::class, 's')
            ->where('s.contentType = :type AND s.contentId = :id')
            ->setParameter('type', $type)->setParameter('id', $id)
            ->getQuery()->setHint(Query::HINT_REFRESH, true)->getOneOrNullResult();
    }

    public function preview(string $type, string $id): ?DraftPreview
    {
        return $this->em->getRepository(DraftPreview::class)->findOneBy(['contentType' => $type, 'contentId' => $id]);
    }

    public function previewById(string $id): ?DraftPreview
    {
        return $this->em->find(DraftPreview::class, $id);
    }

    public function saveSchedule(ScheduledPublication $schedule): void
    {
        $this->em->persist($schedule);
        $this->em->flush();
    }

    public function savePreview(DraftPreview $preview): void
    {
        $this->em->persist($preview);
        $this->em->flush();
    }

    public function removeSchedule(ScheduledPublication $schedule): void
    {
        $this->em->remove($schedule);
        $this->em->flush();
    }

    public function removePreview(DraftPreview $preview): void
    {
        $this->em->remove($preview);
        $this->em->flush();
    }

    public function due(\DateTimeImmutable $now): array
    {
        return $this->em->createQueryBuilder()->select('s.contentType,s.contentId')->from(ScheduledPublication::class, 's')
            ->where('s.status = :status AND s.scheduledAt <= :now')->setParameter('status', PublicationStatus::Scheduled)->setParameter('now', $now, Types::DATETIME_UTC_IMMUTABLE)
            ->orderBy('s.scheduledAt', 'ASC')->setMaxResults(100)->getQuery()->getArrayResult();
    }

    public function transaction(callable $action): mixed
    {
        return $this->em->getConnection()->transactional($action);
    }

    public function discardUnsavedChanges(): void
    {
        if ($this->em->isOpen()) {
            $this->em->clear();
        } else {
            // The manager service is lazy, so resetting it also refreshes $this->em.
            $this->doctrine->resetManager();
        }
    }

    public function saveFailure(ScheduledPublication $schedule): void
    {
        $this->em->getConnection()->executeStatement(
            'UPDATE publishing_schedules SET status = :status, error = :error, version = version + 1 WHERE id = :id',
            ['status' => $schedule->status->value, 'error' => $schedule->error, 'id' => $schedule->id],
        );
        $this->em->detach($schedule);
    }
}
