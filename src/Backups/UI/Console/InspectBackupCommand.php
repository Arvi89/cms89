<?php

declare(strict_types=1);

namespace App\Backups\UI\Console;

use App\Backups\Application\SiteBackups;
use App\Shared\Error\UserFacingError;
use Symfony\Component\Console\Attribute\Argument;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Style\SymfonyStyle;

#[AsCommand('cms:backup:inspect', description: 'Validate a CMS89 archive and list its contents without changing the site.')]
final readonly class InspectBackupCommand
{
    public function __construct(private SiteBackups $backups)
    {
    }

    public function __invoke(SymfonyStyle $io, #[Argument('Archive ZIP path.')] string $path): int
    {
        try {
            $review = $this->backups->review($path, uploaded: false);
        } catch (UserFacingError|\JsonException $e) {
            $io->error($e->getMessage());

            return 1;
        }
        $io->text('Created '.$review['createdAt'].' · '.$review['files'].' files');
        $io->table(['Content table', 'Records'], array_map(static fn (string $table, int $count): array => [$table, $count], array_keys($review['counts']), $review['counts']));

        return 0;
    }
}
