<?php

declare(strict_types=1);

namespace App\Publishing\Contracts;

final readonly class PublicationDraft
{
    public function __construct(
        public string $id,
        public string $title,
        public int $version,
        public string $status,
        public array $snapshot,
    ) {
    }
}
