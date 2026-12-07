<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\UI\Console;

use Cms89\Cms\Publishing\Application\ManagePublications;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;

#[AsCommand(name: 'cms89:publish-due', description: 'Publish scheduled pages and posts that are due, using their latest saved draft. Run it every minute from cron for exact timing.')]
final class PublishDueCommand extends Command
{
    public function __construct(private readonly ManagePublications $publications)
    {
        parent::__construct();
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $result = $this->publications->publishDue();
        $output->writeln(sprintf('%d published; %d need attention.', $result['published'], $result['failed']));

        return $result['failed'] ? Command::FAILURE : Command::SUCCESS;
    }
}
