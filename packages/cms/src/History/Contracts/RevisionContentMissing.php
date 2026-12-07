<?php

declare(strict_types=1);

namespace Cms89\Cms\History\Contracts;

final class RevisionContentMissing extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('This page or post is no longer available.');
    }
}
