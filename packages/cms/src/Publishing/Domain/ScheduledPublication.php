<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\Domain;

final class ScheduledPublication
{
    public const int ERROR_LIMIT = 1000;

    public private(set) string $id;
    public private(set) int $version = 1;
    public private(set) PublicationStatus $status = PublicationStatus::Scheduled;
    public private(set) ?string $error = null;

    /**
     * @param array<string, mixed> $snapshot The source module's draft when it was scheduled, opaque to Publishing.
     *                                       It is a record only: the latest saved draft is what goes live.
     */
    public function __construct(
        public private(set) string $contentType,
        public private(set) string $contentId,
        public private(set) string $title,
        public private(set) int $sourceVersion,
        public private(set) array $snapshot,
        public private(set) \DateTimeImmutable $scheduledAt,
    ) {
        $this->id = bin2hex(random_bytes(16));
    }

    public function revision(): string
    {
        return $this->id.':'.$this->version;
    }

    /**
     * Points the schedule at another saved draft or time and clears an earlier failure or pause.
     *
     * @param array<string, mixed> $snapshot
     */
    public function reschedule(string $title, int $sourceVersion, array $snapshot, \DateTimeImmutable $at): void
    {
        $this->title = $title;
        $this->sourceVersion = $sourceVersion;
        $this->snapshot = $snapshot;
        $this->scheduledAt = $at;
        $this->status = PublicationStatus::Scheduled;
        $this->error = null;
    }

    public function isDue(\DateTimeImmutable $now): bool
    {
        return PublicationStatus::Scheduled === $this->status && $this->scheduledAt <= $now;
    }

    public function startPublishing(\DateTimeImmutable $now): void
    {
        if (!$this->isDue($now)) {
            throw new \LogicException('Only a due schedule can start publishing.');
        }
        $this->status = PublicationStatus::Processing;
    }

    public function fail(string $reason): void
    {
        $this->status = PublicationStatus::Failed;
        $this->error = mb_substr($reason, 0, self::ERROR_LIMIT);
    }
}
