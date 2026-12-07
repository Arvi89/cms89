<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Domain;

/** A page's editable state, stored for schedules, previews and revisions. */
final readonly class PageSnapshot
{
    /**
     * @param array<string, mixed> $seo
     * @param array<string, mixed> $sidebar
     */
    public function __construct(
        public string $title,
        public string $slug,
        public Document $document,
        public bool $showTitle,
        public bool $showDate,
        public array $seo,
        public array $sidebar,
    ) {
    }

    /**
     * The stored form; ContentPageEditor reads it back and validates the document again.
     *
     * @return array{title: string, slug: string, document: array<string, mixed>, showTitle: bool, showDate: bool, seo: array<string, mixed>, sidebar: array<string, mixed>}
     */
    public function toArray(): array
    {
        return [
            'title' => $this->title, 'slug' => $this->slug, 'document' => $this->document->toArray(),
            'showTitle' => $this->showTitle, 'showDate' => $this->showDate, 'seo' => $this->seo, 'sidebar' => $this->sidebar,
        ];
    }
}
