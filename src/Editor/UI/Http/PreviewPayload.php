<?php

declare(strict_types=1);

namespace App\Editor\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class PreviewPayload
{
    public function __construct(
        #[Assert\Length(max: 200)] public string $title,
        public array $document,
        public bool $showTitle = true,
        public bool $showDate = true,
        #[Assert\Regex('/^[a-f0-9]{32}$/D')] public ?string $pageId = null,
        public ?array $seo = null,
        public ?array $sidebar = null,
    ) {
    }
}
