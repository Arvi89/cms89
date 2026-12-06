<?php

declare(strict_types=1);

namespace App\Backups\Application;

use App\Shared\Error\UserFacingError;

final class RestoreReviewUnavailable extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('This review is no longer available. Upload the archive to review it again.');
    }
}
