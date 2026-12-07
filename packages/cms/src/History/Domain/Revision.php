<?php

declare(strict_types=1);

namespace Cms89\Cms\History\Domain;

use Cms89\Cms\Shared\Error\UserFacingError;

final readonly class Revision
{
    public string $id;
    public \DateTimeImmutable $createdAt;

    public function __construct(
        public string $type,
        public string $contentId,
        public int $contentVersion,
        public array $snapshot,
        public string $status,
        public ?string $actorId = null,
        ?string $id = null,
        ?\DateTimeImmutable $createdAt = null,
    ) {
        if (!preg_match('/^[a-z][a-z0-9_-]{0,31}$/D', $type)
            || !preg_match('/^[a-f0-9]{32}$/D', $contentId) || $contentVersion < 1
            || !in_array($status, ['draft', 'published'], true)
            || (null !== $actorId && !preg_match('/^[a-f0-9]{32}$/D', $actorId))
            || strlen(json_encode($snapshot, JSON_THROW_ON_ERROR)) > 350000) {
            throw new UserFacingError('Invalid revision snapshot.');
        }
        $this->id = $id ?? bin2hex(random_bytes(16));
        $this->createdAt = $createdAt ?? new \DateTimeImmutable();
    }
}
