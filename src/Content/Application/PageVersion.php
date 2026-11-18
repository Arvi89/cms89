<?php

declare(strict_types=1);

namespace App\Content\Application;

use App\Content\Contracts\EditConflict;
use App\Content\Domain\Page;

final class PageVersion
{
    public static function expect(Page $page, int $version): void
    {
        if ($version !== $page->getVersion()) {
            throw new EditConflict();
        }
    }
}
