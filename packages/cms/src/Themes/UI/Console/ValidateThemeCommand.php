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

#[AsCommand(name: 'cms89:theme:validate', description: 'Validate a CMS89 theme directory, including its sandboxed Twig templates.')]
final class ValidateThemeCommand extends Command
{
    public function __construct(private readonly ThemeDeveloperTools $themes)
    {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this->addArgument('source', InputArgument::REQUIRED, 'Path to the theme directory containing theme.json.');
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        try {
            $theme = $this->themes->validateDirectory($input->getArgument('source'));
            $io->success(sprintf('%s (%s) %s is valid for theme API 1.', $theme->name, $theme->id, $theme->version));
            $io->text('Fingerprint: '.$theme->fingerprint);

            return Command::SUCCESS;
        } catch (ThemeInvalid $error) {
            $io->error($error->getMessage());

            return Command::FAILURE;
        }
    }
}
