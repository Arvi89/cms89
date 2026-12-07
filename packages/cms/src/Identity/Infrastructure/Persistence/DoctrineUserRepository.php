<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Infrastructure\Persistence;

use Cms89\Cms\Identity\Application\UserConflict;
use Cms89\Cms\Identity\Domain\User;
use Cms89\Cms\Identity\Domain\UserRepository;
use Cms89\Cms\Shared\Error\UserFacingError;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\OptimisticLockException;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Contracts\EventDispatcher\EventDispatcherInterface;

#[AsAlias(UserRepository::class)]
final readonly class DoctrineUserRepository implements UserRepository
{
    public function __construct(private EntityManagerInterface $em, private ?EventDispatcherInterface $events = null)
    {
    }

    public function find(string $id): ?User
    {
        return $this->em->find(User::class, $id);
    }

    public function findByEmail(string $email): ?User
    {
        return $this->em->getRepository(User::class)->findOneBy(['email' => strtolower(trim($email))]);
    }

    public function findByUsername(string $username): ?User
    {
        return $this->em->getRepository(User::class)->findOneBy(['username' => strtolower(trim($username))]);
    }

    public function all(): array
    {
        return $this->em->getRepository(User::class)->findBy([], ['email' => 'ASC']);
    }

    public function refresh(User $user): void
    {
        $this->em->refresh($user);
    }

    public function save(User $user): void
    {
        try {
            $this->em->getConnection()->transactional(function () use ($user): void {
                $original = $this->em->getUnitOfWork()->getOriginalEntityData($user);
                $this->em->persist($user);
                $this->em->flush();
                UserLifecycleEvents::dispatch($this->events, $user, $original);
            });
        } catch (\Throwable $error) {
            $this->em->clear();

            throw match (true) {
                $error instanceof UniqueConstraintViolationException => new UserFacingError('This email address or username is already in use.'),
                $error instanceof OptimisticLockException => new UserConflict(),
                default => $error,
            };
        }
    }
}
