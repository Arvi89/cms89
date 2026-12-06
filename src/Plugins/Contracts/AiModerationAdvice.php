<?php

declare(strict_types=1);

namespace App\Plugins\Contracts;

final readonly class AiModerationAdvice
{
    /** @param list<string> $categories */
    public function __construct(public bool $flagged, public array $categories, public string $reason)
    {
    }
}
