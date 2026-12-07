<?php

declare(strict_types=1);

namespace Cms89\Cms\Publishing\Contracts;

/** The saved version and text an editor can submit for editorial feedback. */
final readonly class ReviewDraft
{
    public string $text;

    public function __construct(public int $version, string $title, string $body, string $excerpt = '')
    {
        $this->text = implode("\n\n", array_filter([$title, $excerpt, $body], static fn (string $part): bool => '' !== $part));
    }
}
