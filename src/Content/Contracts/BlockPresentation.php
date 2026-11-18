<?php

declare(strict_types=1);

namespace App\Content\Contracts;

final readonly class BlockPresentation
{
    public function __construct(public string $template, public array $parameters)
    {
    }
}
