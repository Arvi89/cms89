<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

/** A presentation module validates new sidebar assignments without owning page content. */
interface PageSidebarPolicy
{
    public function validate(
        array $choice,
        ?string $pageId = null,
        ?string $routeKey = null,
        array $previous = [],
    ): array;
}
