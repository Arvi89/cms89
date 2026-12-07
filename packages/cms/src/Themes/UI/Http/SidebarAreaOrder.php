<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class SidebarAreaOrder
{
    public function __construct(
        #[Assert\PositiveOrZero]
        public int $version,
        #[Assert\Count(max: 10)]
        #[Assert\Unique]
        #[Assert\All([new Assert\Type('string'), new Assert\Regex('/^[a-f0-9]{32}$/D')])]
        public array $order,
    ) {
    }
}
