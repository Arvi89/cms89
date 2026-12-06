<?php

declare(strict_types=1);

namespace App\Comments\Domain;

enum CommentStatus: string
{
    case Pending = 'pending';
    case Approved = 'approved';
    case Spam = 'spam';
    case Trash = 'trash';
}
