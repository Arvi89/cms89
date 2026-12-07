<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\Application;

use Cms89\Cms\Shared\Error\UserFacingError;

final class RestoreReviewUnavailable extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This review is no longer available. Upload the archive to review it again.');
    }
}
