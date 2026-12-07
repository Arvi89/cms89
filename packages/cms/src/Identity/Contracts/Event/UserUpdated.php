<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\Contracts\Event;

final readonly class UserUpdated
{
    /** @param list<string> $changedFields Names only; never account values. */
    public function __construct(
        public string $userId,
        public int $version,
        public array $changedFields,
        public \DateTimeImmutable $occurredAt = new \DateTimeImmutable(),
    ) {
    }
}
