<?php

declare(strict_types=1);

namespace Cms89\Cms\Themes\Application;

use Cms89\Cms\Themes\Contracts\SidebarBlockType;
use Cms89\Cms\Themes\Contracts\ThemeInvalid;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

final class RegisteredSidebarBlockTypes
{
    /** @var array<string, SidebarBlockType>|null */
    private ?array $types = null;

    /** @param iterable<SidebarBlockType> $providers */
    public function __construct(#[AutowireIterator('app.sidebar_block_type')] private readonly iterable $providers)
    {
    }

    /** @return list<SidebarBlockType> */
    public function all(): array
    {
        return array_values($this->map());
    }

    public function get(string $name): SidebarBlockType
    {
        return $this->map()[$name] ?? throw new ThemeInvalid('This theme area block is not available.');
    }

    /** @return array<string, SidebarBlockType> */
    private function map(): array
    {
        if (null === $this->types) {
            $this->types = [];
            foreach ($this->providers as $type) {
                if (isset($this->types[$type->name()])) {
                    throw new \LogicException('Theme area block names must be unique.');
                }
                $this->types[$type->name()] = $type;
            }
            uasort($this->types, static fn (SidebarBlockType $a, SidebarBlockType $b): int => strcasecmp($a->label(), $b->label()));
        }

        return $this->types;
    }
}
