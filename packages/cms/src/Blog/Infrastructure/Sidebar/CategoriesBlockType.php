<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Sidebar;

use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Themes\Contracts\SidebarBlockType;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.sidebar_block_type')]
final readonly class CategoriesBlockType implements SidebarBlockType
{
    public function name(): string
    {
        return 'blog.categories';
    }

    public function label(): string
    {
        return 'Categories';
    }

    public function fields(): array
    {
        return [
            'title' => ['type' => 'text', 'label' => 'Heading', 'maxLength' => 80],
            'showCounts' => ['type' => 'boolean', 'label' => 'Show post counts'],
        ];
    }

    public function defaults(): array
    {
        return ['title' => 'Categories', 'showCounts' => true];
    }

    public function normalize(array $settings): array
    {
        $settings = SidebarSettings::normalize($settings, $this->defaults());
        if (!is_bool($settings['showCounts'])) {
            throw new UserFacingError('Choose whether to show category counts.');
        }

        return $settings;
    }

    public function imageIds(array $settings): array
    {
        return [];
    }
}
