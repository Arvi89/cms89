<?php

declare(strict_types=1);

namespace Cms89\Cms\History\Contracts;

final class RevisionConflict extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('The draft changed since you opened its history. Reload before restoring a revision.');
    }
}
