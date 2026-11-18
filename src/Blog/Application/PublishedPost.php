<?php

declare(strict_types=1);

namespace App\Blog\Application;

final readonly class PublishedPost
{
    public function __construct(
        public string $id,
        public string $title,
        public string $slug,
        public array $document,
        public string $excerpt,
        public \DateTimeImmutable $publishedAt,
        public bool $showTitle = true,
        public bool $showDate = true,
        public ?array $featuredImage = null,
        public array $taxonomyIds = [],
        public array $seo = [],
        public array $reading = [],
    ) {
    }
}
