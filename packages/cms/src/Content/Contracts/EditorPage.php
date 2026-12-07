<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

final readonly class EditorPage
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
        public ?string $routeKey = null,
        public array $seo = [],
        public array $sidebar = [],
    ) {
    }
}
