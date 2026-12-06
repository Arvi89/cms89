<?php

declare(strict_types=1);

namespace App\Patterns\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class PatternPayload
{
    public function __construct(
        #[Assert\NotBlank] #[Assert\Length(max: 120)] public string $name,
        public array $document,
        #[Assert\PositiveOrZero] public int $version = 0,
    ) {
    }
}
