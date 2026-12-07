<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Contracts;

final readonly class NavigationTarget
{
    public function __construct(
        public string $type,
        public string $id,
        public string $label,
        public ?string $url,
        public ?string $editUrl = null,
        public string $status = 'published',
        public bool $selectable = true,
    ) {
    }
}
