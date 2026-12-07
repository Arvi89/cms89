<?php

declare(strict_types=1);

namespace Cms89\Cms\Editor\UI\Http;

use Cms89\Cms\Media\Contracts\MediaFolder;
use Cms89\Cms\Media\Contracts\MediaItem;
use Cms89\Cms\Media\Contracts\MediaUse;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

final readonly class MediaPresenter
{
    public function __construct(private UrlGeneratorInterface $urls)
    {
    }

    public function item(MediaItem $item): array
    {
        return [
            'id' => $item->id, 'name' => $item->name, 'filename' => $item->filename ?? $item->name, 'title' => $item->title,
            'alt' => $item->alt, 'caption' => $item->caption, 'version' => $item->version, 'archived' => $item->archived,
            'updatedAt' => ($item->updatedAt ?? $item->createdAt)->format(DATE_ATOM), 'folderId' => $item->folderId,
            'thumbnailSrc' => 'image' === $item->kind ? $this->urls->generate('media_image_variant', ['id' => $item->id, 'width' => 320]) : null,
            'previewSrc' => 'image' === $item->kind ? $this->urls->generate('media_image_variant', ['id' => $item->id, 'width' => 1280]) : null,
            'src' => match ($item->kind) {
                'document' => $this->urls->generate('media_file', ['id' => $item->id]),
                'video' => $item->sourceUrl,
                default => $this->urls->generate('content_image', ['id' => $item->id]),
            },
            'kind' => $item->kind, 'sourceUrl' => $item->sourceUrl, 'provider' => $item->provider, 'embedUrl' => $item->embedUrl,
            'mimeType' => $item->mimeType, 'width' => $item->width, 'height' => $item->height,
            'bytes' => $item->bytes, 'createdAt' => $item->createdAt->format(DATE_ATOM),
            'scope' => $item->scope,
            'usages' => array_map(static fn (MediaUse $use): array => [
                'type' => $use->type, 'id' => $use->id, 'title' => $use->title,
                'draft' => $use->draft, 'published' => $use->published,
            ], $item->usages),
        ];
    }

    public function folder(MediaFolder $folder): array
    {
        return ['id' => $folder->id, 'name' => $folder->name, 'count' => $folder->itemCount, 'archivedCount' => $folder->archivedItemCount, 'totalCount' => $folder->itemCount + $folder->archivedItemCount, 'scope' => $folder->scope];
    }
}
