<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\UI\Console;

use Cms89\Cms\Backups\Application\SiteBackups;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\Console\Attribute\Argument;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Style\SymfonyStyle;
use Symfony\Component\Filesystem\Filesystem;

#[AsCommand('cms:backup:export', description: 'Export private site content and original media to a ZIP archive.')]
final readonly class BackupCommand
{
    public function __construct(private SiteBackups $backups, private Filesystem $files)
    {
    }

    public function __invoke(SymfonyStyle $io, #[Argument('Destination ZIP path.')] string $path): int
    {
        if (file_exists($path)) {
            $io->error('The destination already exists. Choose a new file.');

            return 1;
        }
        try {
            $source = $this->backups->export();
            try {
                $this->files->copy($source, $path, false);
                chmod($path, 0o600);
            } finally {
                unlink($source);
            }
        } catch (UserFacingError $e) {
            $io->error($e->getMessage());

            return 1;
        }
        $io->success('Content archive saved to '.$path);

        return 0;
    }
}
