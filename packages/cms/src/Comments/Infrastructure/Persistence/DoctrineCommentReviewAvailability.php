<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Infrastructure\Persistence;

use Cms89\Cms\Comments\Contracts\CommentReviewAvailability;
use Doctrine\DBAL\ArrayParameterType;
use Doctrine\DBAL\Connection;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(CommentReviewAvailability::class)]
final readonly class DoctrineCommentReviewAvailability implements CommentReviewAvailability
{
    public function __construct(private Connection $connection)
    {
    }

    public function reviewableIds(array $commentIds): array
    {
        $available = [];
        foreach (array_chunk(array_values(array_unique($commentIds)), 500) as $batch) {
            array_push($available, ...$this->connection->executeQuery(
                "SELECT id FROM blog_comments WHERE id IN (?) AND status NOT IN ('spam', 'trash')",
                [$batch], [ArrayParameterType::STRING],
            )->fetchFirstColumn());
        }

        return $available;
    }
}
