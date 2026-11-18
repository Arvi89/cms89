<?php

declare(strict_types=1);

namespace App\Content\Infrastructure\Sidebar;

use App\Themes\Contracts\SidebarBlockPresentation;
use App\Themes\Contracts\SidebarBlockRenderer;
use Symfony\Component\DependencyInjection\Attribute\AutoconfigureTag;

#[AutoconfigureTag('app.sidebar_block_renderer')]
final readonly class CustomContentBlockRenderer implements SidebarBlockRenderer
{
    public function name(): string
    {
        return 'content.custom';
    }

    public function present(array $settings, array $context): SidebarBlockPresentation
    {
        return new SidebarBlockPresentation('@content/sidebar/custom.html.twig', ['settings' => $settings, 'context' => $context]);
    }
}
