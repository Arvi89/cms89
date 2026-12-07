<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\UI\Console;

use Cms89\Cms\Backups\Application\SiteBackups;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\Console\Attribute\Argument;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Attribute\Option;
use Symfony\Component\Console\Style\SymfonyStyle;

#[AsCommand('cms:backup:restore', description: 'Replace site content from an archive, preserving accounts and secrets.')]
final readonly class RestoreBackupCommand
{
    public function __construct(private SiteBackups $backups)
    {
    }

    public function __invoke(
        SymfonyStyle $io,
        #[Argument('Archive ZIP path.')] string $path,
        #[Option('Replace content after validation and a recovery backup.')] bool $force = false,
    ): int {
        if (!$force) {
            $io->error('Run cms:backup:inspect first. Restoring replaces content; pass --force when ready.');

            return 1;
        }
        try {
            $review = $this->backups->review($path, uploaded: false);
            $recovery = $this->backups->restore($path, $review['fingerprint'], uploaded: false);
        } catch (UserFacingError|\JsonException $e) {
            $io->error($e->getMessage());

            return 1;
        }
        $io->success('Content restored. Schedules are paused and preview links revoked. Recovery: '.$recovery);

        return 0;
    }
}
