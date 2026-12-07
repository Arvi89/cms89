<?php

declare(strict_types=1);

namespace Cms89\Cms\Admin\Contracts;

/** A count and direct link to an actionable queue, never private message content. */
final readonly class AttentionItem
{
    /** @param array<array-key, mixed> $parameters */
    public function __construct(
        public string $id,
        public string $label,
        public int $count,
        public string $route,
        public array $parameters = [],
        public string $description = '',
        public ?string $navigationRoute = null,
        public ?string $pluginId = null,
    ) {
        if (!preg_match('/^[a-z][a-z0-9.-]{0,119}$/D', $id) || '' === trim($label) || mb_strlen($label) > 120
            || $count < 0 || !preg_match('/^[A-Za-z0-9_.]+$/D', $route) || mb_strlen($description) > 500
            || (null !== $navigationRoute && !preg_match('/^[A-Za-z0-9_.]+$/D', $navigationRoute))
            || (null !== $pluginId && !preg_match('/^[a-z][a-z0-9-]{0,79}$/D', $pluginId))) {
            throw new \InvalidArgumentException('Invalid administration attention item.');
        }
        foreach ($parameters as $name => $value) {
            if (!is_string($name) || (!is_string($value) && !is_int($value))) {
                throw new \InvalidArgumentException('Attention route parameters must be named scalar values.');
            }
        }
    }
}
