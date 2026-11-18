<?php

declare(strict_types=1);

namespace App\Site\Contracts;

interface SiteIdentityProvider
{
    /** Safe public values and route-generated URLs for theme templates. */
    public function get(): array;
}
