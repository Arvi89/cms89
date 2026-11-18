<?php

declare(strict_types=1);

namespace App\Content\Contracts;

/** Paginated blocks share one page query parameter per document. */
interface PaginatedBlockType extends DynamicBlockType
{
    public function hasPagination(array $settings): bool;
}
