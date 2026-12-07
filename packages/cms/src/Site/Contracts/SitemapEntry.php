<?php

declare(strict_types=1);

namespace Cms89\Cms\Site\Contracts;

final readonly class SitemapEntry
{
    public function __construct(public string $url, public ?\DateTimeImmutable $updatedAt = null)
    {
    }
}
