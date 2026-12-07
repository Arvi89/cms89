<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Sidebar;

use Cms89\Cms\Shared\Error\UserFacingError;
use Cms89\Cms\Themes\Contracts\SidebarBlockType;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.sidebar_block_type')]
final readonly class RecentPostsBlockType implements SidebarBlockType
{
    public function name(): string
    {
        return 'blog.recentPosts';
    }

    public function label(): string
    {
        return 'Recent posts';
    }

    public function fields(): array
    {
        return [
            'title' => ['type' => 'text', 'label' => 'Heading', 'maxLength' => 80],
            'count' => ['type' => 'number', 'label' => 'Number of posts', 'min' => 1, 'max' => 10],
        ];
    }

    public function defaults(): array
    {
        return ['title' => 'Recent posts', 'count' => 5];
    }

    public function normalize(array $settings): array
    {
        $settings = SidebarSettings::normalize($settings, $this->defaults());
        if (!is_int($settings['count']) || $settings['count'] < 1 || $settings['count'] > 10) {
            throw new UserFacingError('Show between 1 and 10 recent posts.');
        }

        return $settings;
    }

    public function imageIds(array $settings): array
    {
        return [];
    }
}
