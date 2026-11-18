<?php

declare(strict_types=1);

namespace App\Patterns\Domain;

final readonly class PatternImageReference
{
    public function __construct(public string $patternId, public string $assetId)
    {
    }
}
