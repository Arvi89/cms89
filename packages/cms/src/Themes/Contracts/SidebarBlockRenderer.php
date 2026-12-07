<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Contracts;

interface SidebarBlockRenderer
{
    public function name(): string;

    public function present(array $settings, array $context): SidebarBlockPresentation;
}
