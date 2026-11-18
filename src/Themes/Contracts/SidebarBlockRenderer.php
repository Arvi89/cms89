<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

interface SidebarBlockRenderer
{
    public function name(): string;

    public function present(array $settings, array $context): SidebarBlockPresentation;
}
