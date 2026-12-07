<?php

declare(strict_types=1);

namespace Cms89\Cms\Editor\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class MediaMetadataPayload
{
    public function __construct(
        #[Assert\Positive]
        public int $version,
        #[Assert\NotBlank]
        #[Assert\Length(max: 200)]
        public string $name,
        #[Assert\Length(max: 500)]
        public string $alt = '',
        #[Assert\Length(max: 1000)]
        public string $caption = '',
    ) {
    }
}
