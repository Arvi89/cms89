<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Infrastructure\Rendering;

use Twig\Attribute\YieldReady;
use Twig\Compiler;
use Twig\Node\Node;

#[YieldReady]
final class BudgetTickNode extends Node
{
    public function __construct(int $line = 0)
    {
        parent::__construct([], [], $line);
    }

    public function compile(Compiler $compiler): void
    {
        $compiler->write('$this->env->getRuntime(')->string(ThemeRenderBudget::class)->raw(")->tick();\n");
    }
}
