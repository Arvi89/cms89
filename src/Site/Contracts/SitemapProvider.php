<?php

declare(strict_types=1);

namespace App\Site\Contracts;

interface SitemapProvider
{
    /** @return iterable<SitemapEntry> */
    public function entries(): iterable;
}
