<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Contracts;

interface PostEditor
{
    public function validateReading(array $reading): array;

    public function validateSeo(array $seo): array;

    public function validateDocument(array $document): array;

    public function validateFeaturedImage(?array $featuredImage): ?array;

    public function get(string $id): EditorPost;

    public function save(
        string $id,
        int $version,
        string $title,
        string $slug,
        array $document,
        bool $showTitle = true,
        bool $showDate = true,
        string $excerpt = '',
        ?array $featuredImage = null,
        array $taxonomyIds = [],
        ?array $seo = null,
        ?array $reading = null,
    ): EditorPost;

    public function publish(string $id, int $version): EditorPost;

    public function unpublish(string $id, int $version): EditorPost;
}
