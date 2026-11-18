<?php

declare(strict_types=1);

namespace App\Publishing\Contracts;

interface PublicationWorkflow
{
    public function state(string $type, string $id): array;

    public function schedule(string $type, string $id, int $version, \DateTimeImmutable $at): array;

    public function cancel(string $type, string $id): void;

    public function share(string $type, string $id, int $version, int $days = 7): array;

    public function revoke(string $type, string $id): void;

    public function changed(string $type, string $id): void;
}
