<?php

declare(strict_types=1);

namespace App\Patterns\Contracts;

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
