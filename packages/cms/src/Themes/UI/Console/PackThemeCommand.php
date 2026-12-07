<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI\Console;

use Cms89\Cms\Themes\Application\ThemeDeveloperTools;
use Cms89\Cms\Themes\Contracts\ThemeInvalid;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;

#[AsCommand(name: 'cms89:theme:pack', description: 'Validate a CMS89 theme and create an uploadable ZIP without overwriting existing files.')]
final class PackThemeCommand extends Command
{
    public function __construct(private readonly ThemeDeveloperTools $themes)
    {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this->addArgument('source', InputArgument::REQUIRED, 'Path to the source theme directory.');
        $this->addArgument('target', InputArgument::REQUIRED, 'New output ZIP path, outside the source directory.');
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        try {
            $theme = $this->themes->pack($input->getArgument('source'), $input->getArgument('target'));
            $io->success(sprintf('Packed %s %s into %s.', $theme->name, $theme->version, $input->getArgument('target')));
            $io->text('Upload this ZIP in Appearance. Its files include the complete validated theme.');

            return Command::SUCCESS;
        } catch (ThemeInvalid $error) {
            $io->error($error->getMessage());

            return Command::FAILURE;
        }
    }
}
