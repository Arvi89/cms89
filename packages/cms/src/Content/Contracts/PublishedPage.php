<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

final readonly class PublishedPage
{
    public function __construct(
        public string $id,
        public string $title,
        public string $slug,
        public string $content,
        public array $document,
        public \DateTimeImmutable $publishedAt,
        public bool $showTitle = true,
        public bool $showDate = true,
        public ?string $routeKey = null,
        public array $seo = [],
        public array $sidebar = [],
    ) {
    }
}
