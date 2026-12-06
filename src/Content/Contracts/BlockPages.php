<?php

declare(strict_types=1);

namespace App\Content\Contracts;

interface BlockPages
{
    public function mount(string $slug, string $block): ?BlockPage;

    /** @return list<BlockPage> */
    public function placements(string $block): array;

    public function present(BlockPage $mount, string $title, BlockPresentation $block): PagePresentation;
}
