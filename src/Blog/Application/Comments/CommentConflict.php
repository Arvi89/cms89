<?php

declare(strict_types=1);

namespace App\Blog\Application\Comments;

final class CommentConflict extends \RuntimeException
{
    public function __construct()
    {
        parent::__construct('This comment changed in another tab. Reload the moderation queue before trying again.');
    }
}
