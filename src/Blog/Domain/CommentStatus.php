<?php

declare(strict_types=1);

namespace App\Blog\Domain;

enum CommentStatus: string
{
    case Pending = 'pending';
    case Approved = 'approved';
    case Spam = 'spam';
    case Trash = 'trash';
}
