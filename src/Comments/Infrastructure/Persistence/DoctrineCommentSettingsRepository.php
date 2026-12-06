<?php

declare(strict_types=1);

namespace App\Comments\Infrastructure\Persistence;

use App\Comments\Application\CommentConflict;
use App\Comments\Domain\CommentSettings;
use App\Comments\Domain\CommentSettingsRepository;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\OptimisticLockException;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;

#[AsAlias(CommentSettingsRepository::class)]
final readonly class DoctrineCommentSettingsRepository implements CommentSettingsRepository
{
    public function __construct(private EntityManagerInterface $em)
    {
    }

    public function get(): ?CommentSettings
    {
        return $this->em->find(CommentSettings::class, 'comments');
    }

    public function save(CommentSettings $settings): void
    {
        try {
            $this->em->persist($settings);
            $this->em->flush();
        } catch (UniqueConstraintViolationException|OptimisticLockException) {
            throw new CommentConflict();
        }
    }
}
