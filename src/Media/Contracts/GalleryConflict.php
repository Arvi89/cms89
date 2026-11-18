<?php

declare(strict_types=1);

namespace App\Media\Contracts;

final class GalleryConflict extends \DomainException
{
    public function __construct()
    {
        parent::__construct('This gallery changed since you opened it. Your edits are still here. Reopen the saved gallery before trying again.');
    }
}
