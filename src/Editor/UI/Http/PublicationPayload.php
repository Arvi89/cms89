<?php

declare(strict_types=1);

namespace App\Editor\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class PublicationPayload
{
    public function __construct(
        #[Assert\Positive] public int $version,
        #[Assert\Length(max: 64)] public ?string $scheduleRevision = null,
    ) {
    }
}
