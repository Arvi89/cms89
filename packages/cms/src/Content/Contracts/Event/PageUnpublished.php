<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts\Event;

final readonly class PageUnpublished
{
    public function __construct(
        public string $pageId,
        public int $version,
        public ?string $previousSlug,
        public \DateTimeImmutable $occurredAt = new \DateTimeImmutable(),
    ) {
    }
}
