<?php

declare(strict_types=1);

namespace Cms89\Cms\Editor\UI\Http;

use Symfony\Component\DependencyInjection\Attribute\Exclude;
use Symfony\Component\Validator\Constraints as Assert;

#[Exclude]
final readonly class GalleryQuery
{
    public function __construct(
        #[Assert\Length(max: 200)] public string $search = '',
        #[Assert\Range(min: 0, max: 1000000)] public int $offset = 0,
        #[Assert\Range(min: 1, max: 100)] public int $limit = 24,
        #[Assert\Choice(choices: ['active', 'archived', 'all'])] public string $status = 'active',
    ) {
    }
}
