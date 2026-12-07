<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\Contracts;

/**
 * Content that can be scheduled and previewed. Publishing stores each draft snapshot as is and
 * hands it back to the source. To sign the media a shared preview shows, it reads only these
 * keys: "document" (Content's document format), and optionally "featuredImage" and
 * "seo.socialImage", each an image with a "src".
 */
interface PublicationSource
{
    public function type(): string;

    public function editorRoute(): string;

    public function draft(string $id): PublicationDraft;

    public function publish(string $id, array $snapshot, ?\DateTimeImmutable $at = null): void;

    /** @return array{template:string, values:array} */
    public function preview(string $id, array $snapshot): array;
}
