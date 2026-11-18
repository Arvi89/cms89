<?php

declare(strict_types=1);

namespace App\History\Contracts;

final readonly class RevisionDocument
{
    public function __construct(
        public string $id,
        public string $title,
        public int $version,
        public array $snapshot,
        public string $editUrl,
        public array $valueLabels = [],
    ) {
    }
}
