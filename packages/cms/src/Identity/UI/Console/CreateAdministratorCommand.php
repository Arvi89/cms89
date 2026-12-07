<?php

declare(strict_types=1);

namespace Cms89\Cms\Identity\UI\Console;

use Cms89\Cms\Identity\Application\CreateAdministrator;
use Cms89\Cms\Shared\Error\UserFacingError;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Question\Question;
use Symfony\Component\Console\Style\SymfonyStyle;

#[AsCommand(name: 'cms89:admin:create', description: 'Create a CMS administrator.')]
final class CreateAdministratorCommand extends Command
{
    public function __construct(private readonly CreateAdministrator $create)
    {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this->addArgument('email', InputArgument::REQUIRED, 'Administrator email');
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $io = new SymfonyStyle($input, $output);
        if (!$input->isInteractive()) {
            $io->error('Run this command interactively to enter a hidden password.');

            return Command::INVALID;
        }
        $password = $this->askPassword($io, 'Password (at least 12 characters, at most 72 bytes)');
        $confirmation = $this->askPassword($io, 'Repeat password');
        if (!is_string($password) || $password !== $confirmation) {
            $io->error('Passwords must match.');

            return Command::INVALID;
        }
        try {
            ($this->create)((string) $input->getArgument('email'), $password);
        } catch (UserFacingError $e) {
            $io->error($e->getMessage());

            return Command::INVALID;
        }
        $io->success('Administrator created.');

        return Command::SUCCESS;
    }

    private function askPassword(SymfonyStyle $io, string $label): mixed
    {
        $question = new Question($label);
        $question->setHidden(true);
        $question->setHiddenFallback(false);
        $question->setTrimmable(false);
        // Console input includes its terminal line ending when trimming is disabled.
        $question->setNormalizer(static fn (#[\SensitiveParameter] ?string $answer): ?string => null === $answer ? null : preg_replace('/(?:\r\n|\r|\n)\z/', '', $answer));

        return $io->askQuestion($question);
    }
}
