<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Application;

use Cms89\Cms\Content\Contracts\EditConflict;
use Cms89\Cms\Content\Domain\Page;

final class PageVersion
{
    public static function expect(Page $page, int $version): void
    {
        if ($version !== $page->getVersion()) {
            throw new EditConflict();
        }
    }
}
