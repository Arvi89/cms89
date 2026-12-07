<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Domain;

enum PostStatus: string
{
    case Draft = 'draft';
    case Published = 'published';
}
