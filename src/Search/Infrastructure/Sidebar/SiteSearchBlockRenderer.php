<?php

declare(strict_types=1);

namespace App\Search\Infrastructure\Sidebar;

use App\Themes\Contracts\SidebarBlockPresentation;
use App\Themes\Contracts\SidebarBlockRenderer;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.sidebar_block_renderer')]
final readonly class SiteSearchBlockRenderer implements SidebarBlockRenderer
{
    public function name(): string
    {
        return 'site.search';
    }

    public function present(array $settings, array $context): SidebarBlockPresentation
    {
        return new SidebarBlockPresentation('@search/sidebar/search.html.twig', ['settings' => $settings]);
    }
}
