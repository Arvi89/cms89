<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

interface PageEditor
{
    public function validateSeo(array $seo): array;

    public function validateDocument(array $document): array;

    public function getByRouteKey(string $key): EditorPage;

    public function get(string $id): EditorPage;

    public function save(
        string $id,
        int $version,
        string $title,
        string $slug,
        array $document,
        bool $showTitle = true,
        bool $showDate = true,
        ?array $seo = null,
        ?array $sidebar = null,
    ): EditorPage;

    public function publish(string $id, int $version): EditorPage;

    public function unpublish(string $id, int $version): EditorPage;
}
