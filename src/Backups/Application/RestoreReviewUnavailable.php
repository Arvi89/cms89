<?php

declare(strict_types=1);

namespace App\Backups\Application;

final class RestoreReviewUnavailable extends \DomainException
{
    public function __construct()
    {
        parent::__construct('This review is no longer available. Upload the archive to review it again.');
    }
}
