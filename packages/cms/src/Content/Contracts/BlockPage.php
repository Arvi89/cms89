<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

final readonly class BlockPage
{
    public const string SLUG = '[a-z0-9]+(?:-[a-z0-9]+)*';

    public function __construct(
        public PublishedPage $page,
        public string $block,
        public string $url,
        public array $settings,
    ) {
    }
}
