<?php

declare(strict_types=1);

namespace App\Media\Contracts;

final class MediaMissing extends \DomainException
{
    public function __construct()
    {
        parent::__construct('This item is not in the media library.');
    }
}
