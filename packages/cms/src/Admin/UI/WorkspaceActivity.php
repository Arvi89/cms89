<?php

declare(strict_types=1);

namespace Cms89\Cms\Admin\UI;

use Cms89\Cms\Blog\Contracts\PostLibrary;
use Cms89\Cms\Content\Contracts\PageLibrary;

final readonly class WorkspaceActivity
{
    public function __construct(private PageLibrary $pages, private PostLibrary $posts)
    {
    }

    /** @return array{items: list<array>, counts: array<string, array<string, int>>} */
    public function overview(bool $drafts): array
    {
        $status = $drafts ? 'draft' : 'all';
        $items = [];
        $counts = [];
        foreach (['page' => $this->pages, 'post' => $this->posts] as $type => $library) {
            $result = $library->list('', $status, 1);
            $counts[$type] = $result['counts'];
            foreach ($result['items'] as $item) {
                $items[] = [...$item, 'type' => $type];
            }
        }
        usort($items, static fn (array $a, array $b): int => [$b['updatedAt'], $b['id']] <=> [$a['updatedAt'], $a['id']]);

        return ['items' => array_slice($items, 0, 6), 'counts' => $counts];
    }
}
