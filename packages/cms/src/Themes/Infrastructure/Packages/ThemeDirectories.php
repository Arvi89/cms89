<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Infrastructure\Packages;

use Symfony\Component\DependencyInjection\Attribute\Autowire;

final readonly class ThemeDirectories
{
    public function __construct(
        #[Autowire('%cms89.path%/themes')] public string $bundled,
        #[Autowire('%kernel.project_dir%/var/themes_%kernel.environment%')] public string $installed,
    ) {
    }
}
