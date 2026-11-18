<?php

declare(strict_types=1);

namespace App\Media\UI\Console;

use App\Media\Contracts\MediaLibrary;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;

#[AsCommand(name: 'app:media:import-existing', description: 'Add existing uploaded image files to this site’s reusable media library without changing their URLs.')]
final class ImportExistingMediaCommand extends Command
{
    public function __construct(private readonly MediaLibrary $library)
    {
        parent::__construct();
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $output->writeln(sprintf('Imported %d existing images. Their public URLs are unchanged.', $this->library->importLegacy()));

        return Command::SUCCESS;
    }
}
