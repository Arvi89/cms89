<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Domain;

/** Searchable projection of a page's draft and published media references. */
final readonly class PageMediaReference
{
    public function __construct(
        public string $pageId,
        public string $assetId,
        public bool $draft,
        public bool $published,
    ) {
    }
}
