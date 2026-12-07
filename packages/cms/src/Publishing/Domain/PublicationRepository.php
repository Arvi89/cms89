<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\Domain;

interface PublicationRepository
{
    public function schedule(string $type, string $id): ?ScheduledPublication;

    public function preview(string $type, string $id): ?DraftPreview;

    public function previewById(string $id): ?DraftPreview;

    public function saveSchedule(ScheduledPublication $schedule): void;

    public function savePreview(DraftPreview $preview): void;

    public function removeSchedule(ScheduledPublication $schedule): void;

    public function removePreview(DraftPreview $preview): void;

    /** @return list<array{contentType:string,contentId:string}> */
    public function due(\DateTimeImmutable $now): array;

    /**
     * @template T
     *
     * @param callable(): T $action
     *
     * @return T
     */
    public function transaction(callable $action): mixed;

    /** Forgets changes that were not saved, for example after a failed transaction closed the unit of work. */
    public function discardUnsavedChanges(): void;

    /** Stores a failed schedule without flushing, because flushing may be what failed. */
    public function saveFailure(ScheduledPublication $schedule): void;
}
