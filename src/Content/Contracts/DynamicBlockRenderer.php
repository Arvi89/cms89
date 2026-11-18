<?php

declare(strict_types=1);

namespace App\Content\Contracts;

interface DynamicBlockRenderer
{
    public function name(): string;

    public function present(array $settings, array $context): BlockPresentation;
}
