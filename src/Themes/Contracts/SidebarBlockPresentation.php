<?php

declare(strict_types=1);

namespace App\Themes\Contracts;

final readonly class SidebarBlockPresentation
{
    public function __construct(public string $template, public array $parameters = [])
    {
    }
}
