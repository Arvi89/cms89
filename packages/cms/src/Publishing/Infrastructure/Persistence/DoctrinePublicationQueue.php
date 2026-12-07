<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\Infrastructure\Persistence;

use Cms89\Cms\Publishing\Contracts\PublicationQueue;
use Cms89\Cms\Publishing\Domain\PublicationStatus;
use Cms89\Cms\Publishing\Domain\ScheduledPublication;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Clock\ClockInterface;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(PublicationQueue::class)]
final readonly class DoctrinePublicationQueue implements PublicationQueue
{
    public function __construct(private EntityManagerInterface $em, private ClockInterface $clock)
    {
    }

    public function list(int $limit, int $offset = 0): array
    {
        $now = $this->clock->now();
        $rows = $this->em->createQueryBuilder()
            ->select('s.title, s.contentType, s.contentId, s.scheduledAt, s.status, s.error')
            ->addSelect("CASE WHEN s.status = 'scheduled' AND s.scheduledAt > :now THEN 1 ELSE 0 END AS HIDDEN upcoming")
            ->from(ScheduledPublication::class, 's')
            ->setParameter('now', $now, Types::DATETIME_UTC_IMMUTABLE)
            ->orderBy('upcoming', 'ASC')
            ->addOrderBy('s.scheduledAt', 'ASC')
            ->addOrderBy('s.id', 'ASC')
            ->setFirstResult(max(0, $offset))
            ->setMaxResults(max(0, min(100, $limit)))
            ->getQuery()
            ->getArrayResult();

        return array_map(static fn (array $row): array => [
            'title' => $row['title'],
            'type' => $row['contentType'],
            'id' => $row['contentId'],
            'at' => $row['scheduledAt'],
            'status' => self::status($row['status'], $row['scheduledAt'], $now),
            'error' => $row['error'],
        ], $rows);
    }

    public function forContent(string $type, array $ids): array
    {
        if ([] === $ids) {
            return [];
        }

        $now = $this->clock->now();
        $rows = $this->em->createQueryBuilder()
            ->select('s.contentId, s.scheduledAt, s.status')
            ->from(ScheduledPublication::class, 's')
            ->where('s.contentType = :type AND s.contentId IN (:ids)')
            ->setParameter('type', $type)
            ->setParameter('ids', $ids)
            ->getQuery()
            ->getArrayResult();

        $schedules = [];
        foreach ($rows as $row) {
            $schedules[$row['contentId']] = [
                'at' => $row['scheduledAt'],
                'status' => self::status($row['status'], $row['scheduledAt'], $now),
            ];
        }

        return $schedules;
    }

    private static function status(PublicationStatus $status, \DateTimeImmutable $scheduledAt, \DateTimeImmutable $now): string
    {
        return PublicationStatus::Scheduled === $status && $scheduledAt <= $now ? 'due' : $status->value;
    }
}
