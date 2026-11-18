<?php

declare(strict_types=1);

namespace App\Editor\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class SidebarOptionsQuery
{
    public function __construct(
        #[Assert\NotBlank(allowNull: true)]
        #[Assert\Regex('/^[a-f0-9]{32}$/D')]
        public ?string $pageId = null,
    ) {
    }
}
