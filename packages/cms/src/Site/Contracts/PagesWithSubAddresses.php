<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Contracts;

/**
 * Pages with addresses of their own below them, like the Blog page's posts and categories.
 * When such a page moves, old links below its address follow it.
 */
interface PagesWithSubAddresses
{
    public function has(string $pageId): bool;
}
