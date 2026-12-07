<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class ThemeAreaQuery
{
    public function __construct(
        #[Assert\Regex('/^[a-f0-9]{32}$/D')] public ?string $variation = null,
        public bool $sidebar = false,
        #[Assert\Regex('/^[a-z][a-zA-Z0-9]{0,39}$/D')] public ?string $region = null,
    ) {
    }
}
