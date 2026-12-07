<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\UI\Console;

use Cms89\Cms\Backups\Application\RestoreReviewArchives;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Style\SymfonyStyle;

#[AsCommand('cms:backup:prune-staged', description: 'Remove expired web restore review uploads.')]
final readonly class PruneRestoreReviewsCommand
{
    public function __construct(private RestoreReviewArchives $reviews)
    {
    }

    public function __invoke(SymfonyStyle $io): int
    {
        $removed = $this->reviews->prune();
        $io->success(sprintf('Removed %d expired restore review upload(s).', $removed));

        return Command::SUCCESS;
    }
}
