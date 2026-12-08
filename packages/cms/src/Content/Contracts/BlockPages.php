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

    /** A view of its own below the page, such as an event, with its own title and address. */
    public function present(BlockPage $mount, string $title, BlockPresentation $block): PagePresentation;

    /** The page itself, with its block shown as given: a form shown again with what to fix, for example. */
    public function presentPage(BlockPage $mount, BlockPresentation $block): PagePresentation;
}
