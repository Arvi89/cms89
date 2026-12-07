<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Sidebar;

use Cms89\Cms\Themes\Contracts\SidebarBlockType;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.sidebar_block_type')]
final readonly class SearchBlockType implements SidebarBlockType
{
    public function name(): string
    {
        return 'blog.search';
    }

    public function label(): string
    {
        return 'Post search';
    }

    public function fields(): array
    {
        return [
            'title' => ['type' => 'text', 'label' => 'Heading', 'maxLength' => 80],
            'placeholder' => ['type' => 'text', 'label' => 'Placeholder', 'maxLength' => 80],
        ];
    }

    public function defaults(): array
    {
        return ['title' => 'Search posts', 'placeholder' => 'Search posts…'];
    }

    public function normalize(array $settings): array
    {
        return SidebarSettings::normalize($settings, $this->defaults());
    }

    public function imageIds(array $settings): array
    {
        return [];
    }
}
