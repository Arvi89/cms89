<?php

declare(strict_types=1);

namespace App\Publishing\Domain;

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

    public function failed(string $type, string $id, string $message): void;
}
