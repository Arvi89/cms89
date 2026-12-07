<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Contracts\Event;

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
