<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\Contracts;

use Cms89\Cms\Shared\Error\UserFacingError;

final class ScheduleConflict extends UserFacingError
{
    /** @param array{at: string, status: string, version: int, revision: string, title: string, error: ?string}|null $schedule */
    public function __construct(public readonly ?array $schedule)
    {
        parent::__construct('The publication schedule changed. Review the current schedule before trying again.');
    }
}
