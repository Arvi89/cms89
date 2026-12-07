<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

final class EditConflict extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('This page changed in another tab. Your local draft is kept. Reload to review the latest version.');
    }
}
