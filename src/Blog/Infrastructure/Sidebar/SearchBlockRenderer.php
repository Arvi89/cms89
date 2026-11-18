<?php

declare(strict_types=1);

namespace App\Blog\Infrastructure\Sidebar;

use App\Themes\Contracts\SidebarBlockPresentation;
use App\Themes\Contracts\SidebarBlockRenderer;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.sidebar_block_renderer')]
final readonly class SearchBlockRenderer implements SidebarBlockRenderer
{
    public function name(): string
    {
        return 'blog.search';
    }

    public function present(array $settings, array $context): SidebarBlockPresentation
    {
        return new SidebarBlockPresentation('@blog/sidebar/search.html.twig', ['settings' => $settings]);
    }
}
