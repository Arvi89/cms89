<?php

declare(strict_types=1);

namespace Cms89\Cms\Editor\UI\Http;

use Cms89\Cms\Media\Contracts\GalleryItem;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

final readonly class GalleryPresenter
{
    public function __construct(private UrlGeneratorInterface $urls)
    {
    }

    public function item(GalleryItem $gallery): array
    {
        $uses = [];
        foreach ($gallery->usages as $use) {
            $key = $use->type.':'.$use->id;
            $previous = $uses[$key] ?? null;
            $uses[$key] = [
                'type' => $use->type, 'id' => $use->id, 'title' => $use->title,
                'draft' => $use->draft || ($previous['draft'] ?? false),
                'published' => $use->published || ($previous['published'] ?? false),
            ];
        }

        return [
            'id' => $gallery->id, 'name' => $gallery->name, 'version' => $gallery->version,
            'images' => array_map(fn (array $image): array => [
                ...$image, 'src' => $this->urls->generate('content_image', ['id' => basename($image['src'])]),
            ], $gallery->images),
            'layout' => $gallery->layout, 'columns' => $gallery->columns, 'lightbox' => $gallery->lightbox,
            'archived' => $gallery->archived,
            'createdAt' => $gallery->createdAt->format(DATE_ATOM), 'updatedAt' => $gallery->updatedAt->format(DATE_ATOM),
            'usages' => array_values($uses), 'usageCount' => count($uses),
            'publishedUsageCount' => count(array_filter($uses, static fn (array $use): bool => $use['published'])),
        ];
    }
}
