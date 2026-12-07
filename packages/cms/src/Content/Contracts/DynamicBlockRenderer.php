<?php

declare(strict_types=1);

namespace Cms89\Cms\Content\Contracts;

interface DynamicBlockRenderer
{
    public function name(): string;

    public function present(array $settings, array $context): BlockPresentation;
}
