<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Sidebar;

use Cms89\Cms\Blog\Application\BlogDiscovery;
use Cms89\Cms\Themes\Contracts\SidebarBlockPresentation;
use Cms89\Cms\Themes\Contracts\SidebarBlockRenderer;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.sidebar_block_renderer')]
final readonly class RecentPostsBlockRenderer implements SidebarBlockRenderer
{
    public function __construct(private BlogDiscovery $discovery)
    {
    }

    public function name(): string
    {
        return 'blog.recentPosts';
    }

    public function present(array $settings, array $context): SidebarBlockPresentation
    {
        return new SidebarBlockPresentation('@blog/sidebar/recent_posts.html.twig', [
            'settings' => $settings,
            'posts' => $this->discovery->recent($settings['count']),
        ]);
    }
}
