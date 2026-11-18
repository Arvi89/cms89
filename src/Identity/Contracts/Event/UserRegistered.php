<?php

declare(strict_types=1);

namespace App\Identity\Contracts\Event;

final readonly class UserRegistered
{
    public function __construct(
        public string $userId,
        public int $version,
        public string $username,
        public \DateTimeImmutable $occurredAt = new \DateTimeImmutable(),
    ) {
    }
}
