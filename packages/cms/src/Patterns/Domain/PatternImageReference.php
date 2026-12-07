<?php

declare(strict_types=1);

namespace Cms89\Cms\Patterns\Domain;

final readonly class PatternImageReference
{
    public function __construct(public string $patternId, public string $assetId)
    {
    }
}
