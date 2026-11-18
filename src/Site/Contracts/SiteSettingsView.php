<?php

declare(strict_types=1);

namespace App\Site\Contracts;

final readonly class SiteSettingsView
{
    /** @param list<array<string, mixed>> $items */
    public function __construct(
        public int $version,
        public ?string $homepageId,
        public array $items,
        public array $identity = [],
    ) {
    }
}
