<?php

declare(strict_types=1);

namespace App\Backups\Contracts;

interface BackupData
{
    public function schema(): string;

    /** Processes each table inside the same database snapshot, keyed by table name. */
    public function export(?callable $consumeTable = null): array;

    public function fingerprint(): string;

    public function restore(array $tables, string $expectedFingerprint): void;

    /** @return array<string, int> Number of validated rows in each table. */
    public function validate(array $tables, ?int $maxRowsPerTable = null): array;
}
