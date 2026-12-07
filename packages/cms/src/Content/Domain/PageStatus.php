<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Domain;

enum PageStatus: string
{
    case Draft = 'draft';
    case Published = 'published';
}
