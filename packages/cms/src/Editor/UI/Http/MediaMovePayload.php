<?php

declare(strict_types=1);

namespace Cms89\Cms\Editor\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class MediaMovePayload
{
    public function __construct(
        #[Assert\Regex('/^[a-f0-9]{32}$/D')]
        public ?string $folderId = null,
        #[Assert\Positive]
        public ?int $version = null,
    ) {
    }
}
