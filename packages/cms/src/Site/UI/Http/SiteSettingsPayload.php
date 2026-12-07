<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class SiteSettingsPayload
{
    /** @param list<array<string, mixed>> $items */
    public function __construct(
        #[Assert\PositiveOrZero]
        public int $version,
        #[Assert\Regex('/^[a-f0-9]{32}$/')]
        public ?string $homepageId,
        #[Assert\Count(max: 100)]
        public array $items,
    ) {
    }
}
