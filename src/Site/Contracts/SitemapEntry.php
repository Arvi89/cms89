<?php

declare(strict_types=1);

namespace App\Site\Contracts;

final readonly class SitemapEntry
{
    public function __construct(public string $url, public ?\DateTimeImmutable $updatedAt = null)
    {
    }
}
