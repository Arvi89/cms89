<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

interface BlockPages
{
    public function mount(string $slug, string $block): ?BlockPage;

    /** @return list<BlockPage> */
    public function placements(string $block): array;

    /**
     * Pages whose draft holds the block while their live version does not show it yet.
     *
     * @return list<array{id: string, title: string}>
     */
    public function drafts(string $block): array;

    public function present(BlockPage $mount, string $title, BlockPresentation $block): PagePresentation;
}
