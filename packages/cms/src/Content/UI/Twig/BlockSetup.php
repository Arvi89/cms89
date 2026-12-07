<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\UI\Twig;

use Cms89\Cms\Content\Contracts\BlockPage;
use Cms89\Cms\Content\Contracts\BlockPages;
use Cms89\Cms\Content\Contracts\EditorBlockCatalog;
use Twig\Attribute\AsTwigFunction;

/** Tells a plugin screen where its block appears, so administrators know what visitors can reach. */
final readonly class BlockSetup
{
    public function __construct(private BlockPages $pages, private EditorBlockCatalog $blocks)
    {
    }

    /** @return array{name: string, label: string, available: bool, published: list<BlockPage>, drafts: list<array{id: string, title: string}>} */
    #[AsTwigFunction('block_setup')]
    public function setup(string $block): array
    {
        $definition = array_find($this->blocks->all(), static fn (array $candidate): bool => $block === ($candidate['name'] ?? null));

        return [
            'name' => $block,
            'label' => is_string($definition['label'] ?? null) ? $definition['label'] : $block,
            'available' => null !== $definition,
            'published' => $this->pages->placements($block),
            'drafts' => $this->pages->drafts($block),
        ];
    }
}
