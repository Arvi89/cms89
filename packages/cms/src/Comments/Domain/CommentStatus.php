<?php

declare(strict_types=1);

namespace Cms89\Cms\Comments\Domain;

enum CommentStatus: string
{
    case Pending = 'pending';
    case Approved = 'approved';
    case Spam = 'spam';
    case Trash = 'trash';
}
