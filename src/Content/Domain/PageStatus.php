<?php

declare(strict_types=1);

namespace App\Content\Domain;

enum PageStatus: string
{
    case Draft = 'draft';
    case Published = 'published';
}
