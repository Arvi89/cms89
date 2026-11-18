<?php

declare(strict_types=1);

namespace App\Blog\Domain;

enum PostStatus: string
{
    case Draft = 'draft';
    case Published = 'published';
}
