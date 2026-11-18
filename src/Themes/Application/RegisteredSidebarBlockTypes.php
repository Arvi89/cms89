<?php

declare(strict_types=1);

namespace App\Themes\Application;

use App\Themes\Contracts\SidebarBlockType;
use App\Themes\Contracts\SidebarBlockTypes;
use App\Themes\Contracts\ThemeInvalid;
use Symfony\Component\DependencyInjection\Attribute\AsAlias;
use Symfony\Component\DependencyInjection\Attribute\AutowireIterator;

#[AsAlias(SidebarBlockTypes::class)]
final class RegisteredSidebarBlockTypes implements SidebarBlockTypes
{
    /** @var array<string, SidebarBlockType>|null */
    private ?array $types = null;

    /** @param iterable<SidebarBlockType> $providers */
    public function __construct(#[AutowireIterator('app.sidebar_block_type')] private readonly iterable $providers)
    {
    }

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
