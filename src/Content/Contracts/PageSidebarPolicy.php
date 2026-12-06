<?php

declare(strict_types=1);

namespace App\Content\Contracts;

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
