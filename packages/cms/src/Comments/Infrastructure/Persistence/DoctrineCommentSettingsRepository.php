<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Infrastructure\Persistence;

use Cms89\Cms\Comments\Application\CommentConflict;
use Cms89\Cms\Comments\Domain\CommentSettings;
use Cms89\Cms\Comments\Domain\CommentSettingsRepository;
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
