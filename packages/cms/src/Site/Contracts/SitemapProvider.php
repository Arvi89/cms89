<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Contracts;

interface SitemapProvider
{
    /** @return iterable<SitemapEntry> */
    public function entries(): iterable;
}
