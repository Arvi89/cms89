<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Infrastructure\Rendering;

use Twig\Environment;
use Twig\Node\ForNode;
use Twig\Node\Node;
use Twig\Node\Nodes;
use Twig\NodeVisitor\NodeVisitorInterface;

final class BudgetNodeVisitor implements NodeVisitorInterface
{
    public function enterNode(Node $node, Environment $env): Node
    {
        return $node;
    }

    public function leaveNode(Node $node, Environment $env): Node
    {
        if ($node instanceof ForNode) {
            $node->setNode('body', new Nodes([new BudgetTickNode($node->getTemplateLine()), $node->getNode('body')]));
        }

        return $node;
    }

    public function getPriority(): int
    {
        return 0;
    }
}
