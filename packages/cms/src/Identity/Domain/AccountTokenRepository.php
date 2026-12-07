<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Domain;

interface AccountTokenRepository
{
    public function issue(AccountToken $token): void;

    /** @param callable(User): void $apply */
    public function consume(string $id, string $hash, string $purpose, \DateTimeImmutable $now, callable $apply): bool;
}
