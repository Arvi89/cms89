<?php

declare(strict_types=1);

namespace Cms89\Cms\History\Contracts;

final class RevisionMissing extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('This revision is no longer available.');
    }
}
