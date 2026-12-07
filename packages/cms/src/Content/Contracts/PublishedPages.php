<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

interface PublishedPages
{
    /** @throws PageMissing */
    public function byId(string $id): PublishedPage;

    /** @throws PageMissing */
    public function bySlug(string $slug): PublishedPage;

    /** @throws PageMissing */
    public function byRouteKey(string $key): PublishedPage;
}
