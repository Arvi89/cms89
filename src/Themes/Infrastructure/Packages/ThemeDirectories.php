<?php

declare(strict_types=1);

namespace App\Themes\Infrastructure\Packages;

use Symfony\Component\DependencyInjection\Attribute\Autowire;

final readonly class ThemeDirectories
{
    public function __construct(
        #[Autowire('%kernel.project_dir%/themes')] public string $bundled,
        #[Autowire('%kernel.project_dir%/var/themes_%kernel.environment%')] public string $installed,
    ) {
    }
}
