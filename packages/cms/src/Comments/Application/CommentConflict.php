<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Application;

final class CommentConflict extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('This comment changed in another tab. Reload the moderation queue before trying again.');
    }
}
