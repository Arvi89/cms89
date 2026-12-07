<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Contracts;

interface SiteNavigation
{
    /** Only a currently published page is eligible to serve the homepage. */
    public function homepageId(): ?string;

    /** @return list<array{id: string, label: string, url: ?string, children: array}> */
    public function primary(string $homeUrl = '/', bool $includeBreadcrumbOnly = false): array;
}
