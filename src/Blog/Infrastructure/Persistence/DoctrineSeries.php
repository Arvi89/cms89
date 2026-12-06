<?php

declare(strict_types=1);

namespace App\Blog\Infrastructure\Persistence;

use App\Blog\Domain\Post;
use App\Blog\Domain\PostStatus;
use App\Blog\Domain\Series;
use App\Blog\Domain\SeriesRepository;
use App\Shared\Error\UserFacingError;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\OptimisticLockException;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(SeriesRepository::class)]
final readonly class DoctrineSeries implements SeriesRepository
{
    public function __construct(private EntityManagerInterface $em)
    {
    }

    public function find(string $id): ?Series
    {
        return $this->em->find(Series::class, $id);
    }

    public function bySlug(string $slug): ?Series
    {
        return $this->em->getRepository(Series::class)->findOneBy(['slug' => $slug]);
    }

    public function all(): array
    {
        return $this->em->getRepository(Series::class)->findBy([], ['title' => 'ASC']);
    }

    public function members(string $id, bool $publishedOnly): array
    {
        $q = $this->em->createQueryBuilder()->select('p')->from(Post::class, 'p')->setParameter('series', $id);
        if ($publishedOnly) {
            $q->where('p.status = :status AND p.publishedSeriesId = :series')->setParameter('status', PostStatus::Published)->orderBy('p.publishedAt', 'ASC');
        } else {
            $q->where('p.seriesId = :series OR p.publishedSeriesId = :series')->orderBy('p.createdAt', 'ASC');
        }

        return $q->addOrderBy('p.id', 'ASC')->getQuery()->getResult();
    }

    public function save(Series $series): void
    {
        try {
            $this->em->persist($series);
            $this->em->flush();
        } catch (UniqueConstraintViolationException|OptimisticLockException $e) {
            $this->em->clear();
            throw new UserFacingError('This series changed or its address is already used. Reload and try again.', previous: $e);
        }
    }

    public function remove(Series $series): void
    {
        $this->em->remove($series);
        $this->em->flush();
    }
}
