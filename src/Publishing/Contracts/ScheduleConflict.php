<?php

declare(strict_types=1);

namespace App\Publishing\Contracts;

final class ScheduleConflict extends \DomainException
{
    /** @param array{at: string, status: string, version: int, revision: string, title: string, error: ?string}|null $schedule */
    public function __construct(public readonly ?array $schedule)
    {
        parent::__construct('The publication schedule changed. Review the current schedule before trying again.');
    }
}
