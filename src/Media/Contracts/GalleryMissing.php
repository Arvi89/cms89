<?php

declare(strict_types=1);

namespace App\Media\Contracts;

final class GalleryMissing extends \DomainException
{
    public function __construct()
    {
        parent::__construct('This gallery is no longer available.');
    }
}
