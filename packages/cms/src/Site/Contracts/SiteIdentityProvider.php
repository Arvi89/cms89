<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Contracts;

interface SiteIdentityProvider
{
    /** Safe public values and route-generated URLs for theme templates. */
    public function get(): array;

    /** The public website's language ('en' or 'fr'), cheap enough to ask for every piece of text. */
    public function language(): string;
}
