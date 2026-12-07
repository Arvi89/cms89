<?php

declare(strict_types=1);

namespace Cms89\Cms\Editor\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class MediaVideoPayload
{
    public function __construct(
        #[Assert\NotBlank()]
        #[Assert\Length(max: 2048)]
        public string $url,
        #[Assert\Length(max: 200)]
        public string $name = '',
        #[Assert\Regex('/^[a-f0-9]{32}$/D')]
        public ?string $folderId = null,
    ) {
    }
}
