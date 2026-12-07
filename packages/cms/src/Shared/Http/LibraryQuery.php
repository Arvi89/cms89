<?php

declare(strict_types=1);

namespace Cms89\Cms\Shared\Http;

use Symfony\Component\Validator\Constraints as Assert;

final readonly class LibraryQuery
{
    public const array STATUSES = ['all', 'draft', 'published'];

    public function __construct(
        #[Assert\Length(max: 200)] public string $q = '',
        #[Assert\Choice(choices: self::STATUSES)] public string $status = 'all',
        #[Assert\Range(min: 1, max: 1000000)] public int $page = 1,
    ) {
    }

    public function parameters(?int $page = null, ?string $status = null): array
    {
        return array_filter([
            'q' => trim($this->q),
            'status' => 'all' === ($status ?? $this->status) ? null : ($status ?? $this->status),
            'page' => ($page ?? $this->page) > 1 ? ($page ?? $this->page) : null,
        ], static fn ($value): bool => null !== $value && '' !== $value);
    }
}
