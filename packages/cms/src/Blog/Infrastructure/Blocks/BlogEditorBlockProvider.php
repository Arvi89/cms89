<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Blocks;

use Cms89\Cms\Blog\Application\PostFeedSettings;
use Cms89\Cms\Content\Contracts\EditorBlockProvider;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.editor_block_provider')]
final readonly class BlogEditorBlockProvider implements EditorBlockProvider
{
    public function blocks(): array
    {
        return [[
            'name' => 'blog.posts', 'label' => 'Blog posts', 'glyph' => '▦',
            'description' => 'A live list or grid of published posts',
            'keywords' => 'blog posts feed query grid cards articles list', 'maxInstances' => 10,
            // A post that listed posts would list itself.
            'pagesOnly' => true,
            'help' => 'One feed can show pagination. Turn it off on the others to show a fixed selection.',
            'defaults' => PostFeedSettings::normalize([]),
            'fields' => [
                ['key' => 'layout', 'label' => 'Layout', 'type' => 'select', 'options' => [['value' => 'grid', 'label' => 'Grid'], ['value' => 'list', 'label' => 'List']]],
                ['key' => 'cardLayout', 'label' => 'Card layout', 'type' => 'select', 'options' => [['value' => 'theme', 'label' => 'Theme default'], ['value' => 'equal', 'label' => 'Equal cards']]],
                ['key' => 'columns', 'label' => 'Columns', 'type' => 'select', 'options' => [['value' => 2, 'label' => 'Two'], ['value' => 3, 'label' => 'Three']]],
                ['key' => 'pageSize', 'label' => 'Posts to show', 'type' => 'number', 'min' => 1, 'max' => 24],
                ['key' => 'showPagination', 'label' => 'Show pagination', 'type' => 'checkbox'],
                ['key' => 'showImage', 'label' => 'Show featured images', 'type' => 'checkbox'],
                ['key' => 'showExcerpt', 'label' => 'Show excerpts', 'type' => 'checkbox'],
                ['key' => 'categoryTabs', 'label' => 'Show category tabs on the paginated feed', 'type' => 'checkbox'],
                ['key' => 'allCategoriesLabel', 'label' => 'All categories tab label', 'type' => 'text', 'maxLength' => 80],
                ['key' => 'showDate', 'label' => 'Show publication dates', 'type' => 'checkbox'],
            ],
        ]];
    }
}
