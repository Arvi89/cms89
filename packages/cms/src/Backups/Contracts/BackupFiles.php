<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\Contracts;

/** File ownership stays in the module that understands its storage and validation. */
interface BackupFiles
{
    public function prefix(): string;

    /** @return array<string,string> Archive path => existing local file. */
    public function export(array $tables): array;

    /** Validate staged files, then return archive path => immutable destination. */
    public function targets(array $files, array $tables): array;
}
