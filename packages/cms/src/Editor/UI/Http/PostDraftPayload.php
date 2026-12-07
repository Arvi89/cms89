<?php

declare(strict_types=1);

namespace Cms89\Cms\Editor\UI\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class PostDraftPayload
{
    public function __construct(
        #[Assert\Length(max: 200)] public string $title,
        #[Assert\Length(max: 160)] public string $slug,
        public array $document,
        #[Assert\PositiveOrZero] public int $version,
        public bool $showTitle = true,
        public bool $showDate = true,
        #[Assert\Length(max: 500)] public string $excerpt = '',
        public ?array $featuredImage = null,
        public ?array $seo = null,
        #[Assert\Count(max: 50)] public array $taxonomyIds = [],
        public ?array $reading = null,
    ) {
    }
}
