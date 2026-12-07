<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

/**
 * Offers a published page to show at "/" while no homepage has been chosen,
 * such as the blog once it has posts. Tag implementations "app.homepage_fallback".
 */
interface HomepageFallback
{
    /** Returns null while there is nothing worth showing. */
    public function page(): ?PublishedPage;
}
