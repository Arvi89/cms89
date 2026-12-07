<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Domain;

interface UserRepository
{
    public function find(string $id): ?User;

    public function findByEmail(string $email): ?User;

    public function findByUsername(string $username): ?User;

    /** @return list<User> */
    public function all(): array;

    public function refresh(User $user): void;

    public function save(User $user): void;
}
