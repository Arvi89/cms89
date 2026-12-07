<?php

declare(strict_types=1);

namespace Cms89\Cms\Ai\UI\Console;

use Cms89\Cms\Ai\Application\MoveOldKeys;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;

#[AsCommand(name: 'cms89:ai:move-keys', description: 'Move API keys that AI comment moderation or editorial review saved before AI settings existed. Run it once after upgrading.')]
final class MoveOldKeysCommand extends Command
{
    public function __construct(private readonly MoveOldKeys $move)
    {
        parent::__construct();
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $report = ($this->move)();
        if ([] === $report) {
            $output->writeln('No old API keys found. Nothing to move.');
        }
        foreach ($report as $provider => $result) {
            $output->writeln($provider.': '.$result.'.');
        }
        if ([] !== $report) {
            $output->writeln('Check the keys and the chosen provider in Extensions → AI settings.');
        }

        return Command::SUCCESS;
    }
}
