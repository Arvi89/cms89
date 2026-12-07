<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Contracts;

final readonly class EditorPost
{
    public function __construct(
        public string $id,
        public string $title,
        public string $slug,
        public array $document,
        public int $version,
        public string $status,
        public bool $hasUnpublishedChanges,
        public ?string $publishedSlug,
        public string $updatedAt,
        public bool $showTitle = true,
        public bool $showDate = true,
        public string $excerpt = '',
        public ?array $featuredImage = null,
        public array $taxonomyIds = [],
        public array $seo = [],
        public array $reading = [],
    ) {
    }
}
