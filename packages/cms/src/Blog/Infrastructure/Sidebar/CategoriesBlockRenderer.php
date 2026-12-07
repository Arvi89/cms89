<?php

declare(strict_types=1);

namespace Cms89\Cms\Blog\Infrastructure\Sidebar;

use Cms89\Cms\Blog\Application\BlogDiscovery;
use Cms89\Cms\Themes\Contracts\SidebarBlockPresentation;
use Cms89\Cms\Themes\Contracts\SidebarBlockRenderer;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.sidebar_block_renderer')]
final readonly class CategoriesBlockRenderer implements SidebarBlockRenderer
{
    public function __construct(private BlogDiscovery $discovery)
    {
    }

    public function name(): string
    {
        return 'blog.categories';
    }

    public function present(array $settings, array $context): SidebarBlockPresentation
    {
        return new SidebarBlockPresentation('@blog/sidebar/categories.html.twig', [
            'settings' => $settings,
            'categories' => $this->discovery->categories(),
        ]);
    }
}
