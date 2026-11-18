<?php

declare(strict_types=1);

namespace App\Blog\Contracts;

final class EditConflict extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('This post changed in another tab. Your local draft is kept. Reload to review the latest version.');
    }
}
