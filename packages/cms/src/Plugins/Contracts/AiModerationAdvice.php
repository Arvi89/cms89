<?php

declare(strict_types=1);

namespace Cms89\Cms\Plugins\Contracts;

final readonly class AiModerationAdvice
{
    /** @param list<string> $categories */
    public function __construct(public bool $flagged, public array $categories, public string $reason)
    {
    }
}
