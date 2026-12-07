<?php

declare(strict_types=1);

namespace Cms89\Cms\Patterns\Contracts;

final readonly class PatternView
{
    public function __construct(
        public string $id,
        public string $name,
        public int $version,
        public int $blocks,
        public string $updatedAt,
        public ?array $document = null,
    ) {
    }
}
