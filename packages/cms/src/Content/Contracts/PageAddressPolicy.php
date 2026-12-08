<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

/** A feature whose URLs live under its page's address, like the blog's, checks a new address before the page takes it. */
interface PageAddressPolicy
{
    /** @throws \Cms89\Cms\Shared\Error\UserFacingError when the feature page cannot use $slug */
    public function check(string $slug, string $routeKey): void;
}
