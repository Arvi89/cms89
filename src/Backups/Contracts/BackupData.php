<?php

declare(strict_types=1);

namespace App\Backups\Contracts;

interface BackupData
{
    public function schema(): string;

    public function export(): array;

    public function fingerprint(): string;

    public function restore(array $tables, string $expectedFingerprint): void;

    public function validate(array $tables): void;
}
