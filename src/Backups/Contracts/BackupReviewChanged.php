<?php

declare(strict_types=1);

namespace App\Backups\Contracts;

use App\Shared\Error\UserFacingError;

final class BackupReviewChanged extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('The site changed since the review. Review the archive again before restoring.');
    }
}
