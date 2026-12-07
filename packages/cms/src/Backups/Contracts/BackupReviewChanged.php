<?php

declare(strict_types=1);

namespace Cms89\Cms\Backups\Contracts;

use Cms89\Cms\Shared\Error\UserFacingError;

final class BackupReviewChanged extends UserFacingError
{
    public function __construct()
    {
        parent::__construct('The site changed since the review. Review the archive again before restoring.');
    }
}
